import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 hover:text-white transition-colors cursor-pointer">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const UserAvatar1 = () => <img src="https://ui-avatars.com/api/?name=Emily+Rogers&background=2A3546&color=fff" className="w-[42px] h-[42px] rounded-full border-2 border-slate-700/50" alt="avatar" />;
const UserAvatar2 = () => <img src="https://ui-avatars.com/api/?name=Mark+Thompson&background=2A3546&color=fff" className="w-[42px] h-[42px] rounded-full border-2 border-slate-700/50" alt="avatar" />;
const UserAvatar3 = () => <img src="https://ui-avatars.com/api/?name=Jason+Lee&background=2A3546&color=fff" className="w-[42px] h-[42px] rounded-full border-2 border-slate-700/50" alt="avatar" />;
const UserAvatar4 = () => <img src="https://ui-avatars.com/api/?name=Sarah+Williams&background=2A3546&color=fff" className="w-[42px] h-[42px] rounded-full border-2 border-slate-700/50" alt="avatar" />;
const UserAvatar5 = () => <img src="https://ui-avatars.com/api/?name=Daniel+Carter&background=2A3546&color=fff" className="w-[42px] h-[42px] rounded-full border-2 border-slate-700/50" alt="avatar" />;

export default function Activity() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // API events passed from router
    const apiEvents = location.state?.activity || [];

    const timeAgo = (dateString) => {
        if (!dateString) return "Unknown";
        const date = new Date(dateString);
        const now = new Date();
        const seconds = Math.floor((now - date) / 1000);
        let interval = seconds / 31536000;
        if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? " year ago" : " years ago");
        interval = seconds / 2592000;
        if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? " month ago" : " months ago");
        interval = seconds / 86400;
        if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? " day ago" : " days ago");
        interval = seconds / 3600;
        if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? " hour ago" : " hours ago");
        interval = seconds / 60;
        if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? " min ago" : " mins ago");
        return "just now";
    };

    const renderEvent = (event) => {
        const actorName = event.actor?.login || "Unknown User";
        const actorAvatar = event.actor?.avatar_url || `https://ui-avatars.com/api/?name=${actorName}`;
        const repoName = event.repo?.name || "Unknown Repo";
        const time = timeAgo(event.created_at);
        const type = event.type;
        
        let title = "";
        let content = null;

        if (type === "PushEvent") {
            const branch = event.payload?.ref?.replace("refs/heads/", "") || "branch";
            const commits = event.payload?.commits || [];
            title = `Pushed commits to "${branch}"`;
            content = (
                <div className="pl-[58px] text-[14px] text-slate-300">
                    <p className="mb-2"><strong className="text-white font-semibold">{commits.length} new commit{commits.length !== 1 ? 's' : ''}</strong> pushed to {repoName}</p>
                    <ul className="flex flex-col gap-1 text-[#8b9eb3]">
                        {commits.slice(0, 3).map((c, i) => (
                            <li key={i} className="truncate">- <span className="text-[#90B3EF]">{c.message}</span></li>
                        ))}
                    </ul>
                </div>
            );
        } else if (type === "CreateEvent") {
            const refType = event.payload?.ref_type || "repository";
            const refName = event.payload?.ref || repoName;
            title = `New ${refType} created`;
            content = (
                <div className="pl-[58px]">
                    <p className="text-slate-300 text-[14px]">
                        <strong className="text-white font-semibold">Created</strong> {refType} "{refName}" on {repoName}
                    </p>
                </div>
            );
        } else if (type === "PullRequestEvent") {
            const action = event.payload?.action;
            const pr = event.payload?.pull_request;
            const branchName = pr?.head?.ref || "branch";
            const baseName = pr?.base?.ref || "main";
            if (action === "closed" && pr?.merged) {
                title = `Merged "${branchName}" into "${baseName}"`;
                content = (
                    <div className="pl-[58px]">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="px-2 py-0.5 text-xs font-semibold bg-[#49A349]/90 text-white rounded">
                                <span className="mr-1">✓</span>{branchName}
                            </span>
                            <span className="px-2 py-0.5 text-xs font-semibold bg-[#2A75DD] text-white rounded">
                                {baseName}
                            </span>
                            <span className="px-2 py-0.5 text-xs font-medium bg-[#374151] text-slate-200 rounded">
                                #{pr.number}
                            </span>
                        </div>
                        <div className="bg-[#1C2333] border border-white/5 rounded p-3 text-sm text-slate-300">
                            Merged Pull Request in {repoName}
                        </div>
                    </div>
                );
            } else {
                title = `${action.charAt(0).toUpperCase() + action.slice(1)} pull request in "${repoName}"`;
                content = (
                    <div className="pl-[58px]">
                        <p className="text-slate-300 text-[14px]">
                            <strong className="text-white font-semibold">#{pr?.number}</strong> {pr?.title}
                        </p>
                    </div>
                );
            }
        } else if (type === "IssuesEvent") {
            const action = event.payload?.action;
            const issue = event.payload?.issue;
            title = `${action.charAt(0).toUpperCase() + action.slice(1)} issue on "${repoName}"`;
            content = (
                <div className="pl-[58px]">
                    <p className="text-slate-300 text-[14px]">
                        <strong className="text-white font-semibold">#{issue?.number}</strong> {issue?.title}
                    </p>
                </div>
            );
        } else if (type === "IssueCommentEvent" || type === "PullRequestReviewCommentEvent" || type === "CommitCommentEvent") {
            title = `Commented on "${repoName}"`;
            let commentText = event.payload?.comment?.body || "";
            // Truncate comment
            if(commentText.length > 80) commentText = commentText.substring(0, 80) + '...';
            content = (
                <div className="pl-[58px]">
                    <p className="text-slate-300 text-[14px] italic">
                        "{commentText}"
                    </p>
                </div>
            );
        } else if (type === "DeleteEvent") {
            const refType = event.payload?.ref_type || "ref";
            const refName = event.payload?.ref || "unknown";
            title = `Deleted ${refType} "${refName}"`;
            content = (
                <div className="pl-[58px]">
                    <p className="text-slate-300 text-[14px] text-red-300/80">
                        Deleted from {repoName}
                    </p>
                </div>
            );
        } else {
            title = `Performed ${type.replace("Event", "")} on "${repoName}"`;
            content = <div className="pl-[58px]"></div>;
        }

        return (
            <div key={event.id} className="px-6 py-5 border-b border-white/5 hover:bg-slate-800/30 transition-colors">
                <div className="flex items-start gap-4 mb-3">
                    <img src={actorAvatar} className="w-[42px] h-[42px] rounded-full border-2 border-slate-700/50" alt="avatar" />
                    <div className="flex flex-col">
                        <span className="text-white font-semibold text-[15px] mb-0.5">
                            {title}
                        </span>
                        <span className="text-[13px] text-slate-400">
                            by <span className="text-[#90B3EF] font-medium">{actorName}</span> {time}
                        </span>
                    </div>
                </div>
                {content}
            </div>
        );
    };

    return (
        <div className="min-h-screen w-full relative flex items-center justify-center py-10 px-6 bg-[#0B0F19]" 
             style={{ background: "linear-gradient(135deg, #050B14 0%, #0d121c 100%)" }}>
            
            <div className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#161B28] border border-white/10 rounded overflow-x-hidden shadow-2xl flex flex-col hide-scrollbar">
                {/* Header */}
                <div className="sticky top-0 bg-[#161B28] z-10 flex items-center justify-between px-6 py-5 border-b border-white/5">
                    <h2 className="text-xl font-bold text-white tracking-tight">Latest Activity</h2>
                    <div onClick={() => navigate(-1)} className="p-1 hover:bg-white/5 rounded-full transition-colors cursor-pointer">
                        <CloseIcon />
                    </div>
                </div>

                {/* Content List */}
                <div className="flex flex-col">
                    {apiEvents.length > 0 ? (
                        apiEvents.map(renderEvent)
                    ) : (
                        <div className="px-6 py-10 text-center text-slate-400">
                            No recent activity found or events list is empty.
                        </div>
                    )}
                </div>

                {/* Footer Button */}
                <div className="sticky bottom-0 px-6 py-5 flex items-center justify-center bg-[#131722]/90 backdrop-blur-md">
                    <button className="px-5 py-2 bg-[#2B3548] hover:bg-[#344057] text-[#90B3EF] rounded flex items-center justify-center text-sm font-medium transition-colors border border-white/5 cursor-pointer">
                        Load More Activity
                    </button>
                </div>

            </div>
        </div>
    );
}
