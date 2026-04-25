from fastapi import APIRouter, Depends, HTTPException, Query
from app.utils.dependencies import get_current_user
from app.models.user import User
from app.services.github_service import (
    fetch_user_repositories, 
    fetch_repo_branches, 
    fetch_branch_commits, 
    compare_branches
)
import asyncio

router = APIRouter()

@router.get("/repos")
async def get_repos(current_user: User = Depends(get_current_user)):
    """
    Protected route. Fetches repositories for the connected GitHub account.
    """
    if not current_user.github_access_token:
        raise HTTPException(
            status_code=400, 
            detail="GitHub token missing. Please log in with GitHub again."
        )
        
    repos = await fetch_user_repositories(current_user.github_access_token)
    return repos

@router.get("/repos/{owner}/{repo}/branch-management")
async def get_branch_management_data(
    owner: str, 
    repo: str, 
    branch: str = Query("main", description="The branch to fetch commits for"),
    base_branch: str = Query("main", description="The branch to compare against (usually main)"),
    current_user: User = Depends(get_current_user)
):
    """
    Fetches aggregated data for the branch management UI:
    - List of branches
    - Commits for the specified branch
    - How many commits the branch is ahead/behind the base branch
    """
    if not current_user.github_access_token:
        raise HTTPException(
            status_code=400, 
            detail="GitHub token missing. Please log in with GitHub again."
        )
        
    token = current_user.github_access_token

    # Fetch branches, commits, and compare stats concurrently
    branches_task = fetch_repo_branches(owner, repo, token)
    commits_task = fetch_branch_commits(owner, repo, branch, token)
    
    # We only compare if branch and base_branch are different
    if branch != base_branch:
        compare_task = compare_branches(owner, repo, base_branch, branch, token)
        branches, commits, compare = await asyncio.gather(branches_task, commits_task, compare_task)
    else:
        branches, commits = await asyncio.gather(branches_task, commits_task)
        compare = {"ahead_by": 0, "behind_by": 0, "status": "identical"}
        
    return {
        "branches": branches,
        "commits": commits,
        "compare": compare
    }
