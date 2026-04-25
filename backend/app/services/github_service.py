import httpx
from fastapi import HTTPException
import logging

async def fetch_user_repositories(github_token: str):
    """
    Fetches the authenticated user's repositories from GitHub.
    """
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://api.github.com/user/repos",
            headers={
                "Authorization": f"Bearer {github_token}",
                "Accept": "application/vnd.github.v3+json",
                "User-Agent": "GitPilot",
            },
            params={
                "sort": "updated",
                "per_page": 100
            }
        )
        
        if response.status_code != 200:
            logging.error(f"GitHub API Error: {response.text}")
            raise HTTPException(status_code=response.status_code, detail="Failed to fetch repositories from GitHub")
            
        return response.json()

async def fetch_user_activity(github_username: str, github_token: str):
    """
    Fetches the authenticated user's events directly using the provided github_username.
    """
    async with httpx.AsyncClient() as client:
        # Fetch the user's activity events
        response = await client.get(
            f"https://api.github.com/users/{github_username}/events",
            headers={
                "Authorization": f"Bearer {github_token}",
                "Accept": "application/vnd.github.v3+json",
                "User-Agent": "GitPilot",
            },
            params={
                "per_page": 30
            }
        )
        
        if response.status_code != 200:
            logging.error(f"GitHub API Error: {response.text}")
            raise HTTPException(status_code=response.status_code, detail="Failed to fetch activity from GitHub")
            
        return response.json()

async def fetch_repo_branches(owner: str, repo: str, github_token: str):
    """
    Fetches the branches of a specific repository.
    """
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"https://api.github.com/repos/{owner}/{repo}/branches",
            headers={
                "Authorization": f"Bearer {github_token}",
                "Accept": "application/vnd.github.v3+json",
                "User-Agent": "GitPilot",
            },
            params={
                "per_page": 100
            }
        )
        
        if response.status_code != 200:
            logging.error(f"GitHub API Error: {response.text}")
            raise HTTPException(status_code=response.status_code, detail=f"Failed to fetch branches from GitHub: {response.text}")
            
        return response.json()

async def fetch_branch_commits(owner: str, repo: str, branch: str, github_token: str):
    """
    Fetches the recent commits for a specific branch.
    """
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"https://api.github.com/repos/{owner}/{repo}/commits",
            headers={
                "Authorization": f"Bearer {github_token}",
                "Accept": "application/vnd.github.v3+json",
                "User-Agent": "GitPilot",
            },
            params={
                "sha": branch,
                "per_page": 30
            }
        )
        
        # 404 (Not Found) or 409 (Conflict/Empty) means branch doesn't exist or has no commits
        if response.status_code in (404, 409):
            return []
            
        if response.status_code != 200:
            logging.error(f"GitHub API Error: {response.text}")
            raise HTTPException(status_code=response.status_code, detail=f"Failed to fetch commits from GitHub: {response.text}")
            
        return response.json()

async def compare_branches(owner: str, repo: str, base: str, head: str, github_token: str):
    """
    Compares two branches (base and head) to determine how many commits head is ahead/behind.
    """
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"https://api.github.com/repos/{owner}/{repo}/compare/{base}...{head}",
            headers={
                "Authorization": f"Bearer {github_token}",
                "Accept": "application/vnd.github.v3+json",
                "User-Agent": "GitPilot",
            }
        )
        
        # 404 indicates comparison is not possible or branch doesn't exist
        if response.status_code == 404:
            return {"ahead_by": 0, "behind_by": 0, "status": "unknown"}
            
        if response.status_code != 200:
            logging.error(f"GitHub API Error: {response.text}")
            raise HTTPException(status_code=response.status_code, detail=f"Failed to compare branches from GitHub: {response.text}")
            
        return response.json()
