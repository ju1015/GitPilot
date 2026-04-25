import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Helper components for Icons (to keep it dependency-free and matching the design)
const RocketIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" x2="16.65" y1="21" y2="16.65"></line>
    </svg>
);

const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const NotificationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
    </svg>
);

const GitHubIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.254-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.376.202 2.394.1 2.646.64.699 1.028 1.59 1.028 2.682 0 3.842-2.338 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"></path>
    </svg>
);

const NetworkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <circle cx="6" cy="12" r="3" />
        <path d="M18 6l-5.4 3.6" />
        <path d="M18 18l-5.4-3.6" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
    </svg>
);

const FlowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <rect x="2" y="3" width="6" height="6" rx="1" />
        <rect x="16" y="15" width="6" height="6" rx="1" />
        <rect x="16" y="3" width="6" height="6" rx="1" />
        <path d="M8 6h3a2 2 0 0 1 2 2v8a2 2 0 0 0 2 2h1" />
        <path d="M13 18l-1-1" />
        <path d="M13 8l1-1" />
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
);

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
);

const DocumentIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
    </svg>
);

const BranchManagementIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-100">
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
);

const PullRequestIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-100">
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <path d="M13 6h3a2 2 0 0 1 2 2v7" />
        <line x1="6" y1="9" x2="6" y2="21" />
    </svg>
);

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-100">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

const DiffIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-100">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="9" y1="15" x2="15" y2="15" />
    </svg>
);

const FolderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#DEB887]">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
);

export default function Repositories() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // User data could be either directly in state or inside state.userData, we fallback to Alex
    const userData = location.state?.userData || location.state || { name: 'Alex' };
    
    // Repos are passed from Home.jsx
    const apiRepos = location.state?.repos || [];
    const [searchQuery, setSearchQuery] = useState("");

    // Calculate relative time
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

    // Generate color from string
    const getColor = (str) => {
        const colors = ["bg-slate-700", "bg-emerald-800", "bg-indigo-700", "bg-blue-900", "bg-[#2d5c48]", "bg-[#253f5a]", "bg-purple-900", "bg-orange-800"];
        if (!str) return colors[0];
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        return colors[Math.abs(hash) % colors.length];
    };

    // Map GitHub data if available, use dummy data fallback
    const repos = apiRepos.length > 0 ? apiRepos.map(r => ({
        id: r.id,
        name: r.name,
        description: r.description || "No description available.",
        language: r.language || "Unknown",
        stars: r.stargazers_count || 0,
        updated: timeAgo(r.pushed_at || r.updated_at),
        color: getColor(r.name),
        icon: <NetworkIcon />
    })) : [
        {
            id: 1,
            name: "project-alpha",
            description: "Web Application Development",
            language: "JavaScript",
            stars: 5,
            updated: "3h ago",
            color: "bg-slate-700",
            icon: <NetworkIcon />
        },
        {
            id: 2,
            name: "data-analytics-toolkit",
            description: "Data Analysis Utilities",
            language: "Python",
            stars: 3,
            updated: "1h ago",
            color: "bg-emerald-800",
            icon: <FlowIcon />
        }
    ];

    const filteredRepos = repos.filter(repo =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen w-full relative font-sans text-neutral-300 bg-[#1e2336]" style={{
            background: "linear-gradient(135deg, #161b2c 0%, #1e2538 100%)"
        }}>
            {/* Nav Bar */}
            <nav className="w-full h-[60px] flex items-center justify-between px-6 border-b border-white/5 bg-[#171b29]">
                <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/home')}>
                    <div className="flex items-center gap-2">
                        <RocketIcon />
                        <span className="text-xl font-bold text-white tracking-tight">GitPilot</span>
                    </div>
                    <div className="h-4 w-px bg-white/20 mx-1"></div>
                    <span className="text-[15px] font-medium text-white/90">Select a Repository</span>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-transparent border border-white/10 text-white rounded-[4px] text-sm hover:bg-white/5 transition-colors font-medium">
                        <span className="text-lg leading-none mb-[2px]">+</span> New Repo
                    </button>
                    
                    <button className="p-1.5 bg-[#212638] rounded flex items-center justify-center hover:bg-[#2a3045] transition-colors border border-white/5">
                        <SettingsIcon />
                    </button>
                    
                    <button className="p-1.5 bg-[#212638] rounded flex items-center justify-center hover:bg-[#2a3045] transition-colors border border-white/5">
                        <NotificationIcon />
                    </button>

                    <div className="ml-2 h-7 w-7 rounded overflow-hidden cursor-pointer">
                        <img 
                            src={`https://ui-avatars.com/api/?name=${userData.name}&background=ebdcdc&color=333`} 
                            alt="User Avatar" 
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-[1240px] mx-auto pt-10 px-6 flex items-start gap-6">

                {/* Left Column - Repositories List */}
                <div className="flex-1 flex flex-col">
                    <h1 className="text-2xl font-bold text-white tracking-tight mb-2">Recent Repositories</h1>
                    
                    <div className="flex items-center gap-2 mb-6">
                        <GitHubIcon className="text-white" />
                        <span className="text-sm font-medium text-slate-400">Connected to <strong className="text-white">GitHub</strong></span>
                    </div>

                    <div className="relative mb-6">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon />
                        </div>
                        <input
                            type="text"
                            placeholder="Search repositories..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#1b2133] border border-white/10 text-white text-sm rounded-[6px] pl-10 pr-4 py-2.5 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder-slate-400"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        {filteredRepos.map((repo) => (
                            <div 
                                key={repo.id} 
                                className="group flex items-center justify-between p-4 bg-[#1b2133] border border-white/5 rounded-lg hover:border-white/20 transition-all cursor-pointer hover:bg-[#1f2638]"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded flex items-center justify-center shadow-inner ${repo.color}`}>
                                        {repo.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <h3 className="text-[16px] font-bold text-white leading-tight mb-1">{repo.name}</h3>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                                            <span>{repo.description}</span>
                                            <span>•</span>
                                            <span>{repo.language}</span>
                                            <span>•</span>
                                            <span>{repo.stars} Stars</span>
                                            <span>•</span>
                                            <span>Updated {repo.updated}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="pr-2 text-slate-500 group-hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m9 18 6-6-6-6"/>
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column - Sidebar */}
                <div className="w-[320px] flex flex-col mt-[4px]">
                    <div className="bg-[#1b2133] border border-white/5 rounded-xl flex flex-col overflow-hidden shadow-lg">
                        <div className="p-5 pb-3">
                            <h2 className="text-white font-bold text-[15px]">Features Available</h2>
                        </div>
                        
                        <div className="flex flex-col p-3 gap-2 pb-5">
                            
                            {/* Feature items */}
                            <div 
                                onClick={async () => {
                                    try {
                                        const owner = apiRepos[0]?.owner?.login || 'Susmita-Dey';
                                        const repo = apiRepos[0]?.name || 'Netflix-Clone';
                                        
                                        const token = document.cookie
                                            .split('; ')
                                            .find(row => row.startsWith('token='))
                                            ?.split('=')[1];
                                            
                                        const headers = token ? { Authorization: `Bearer ${token}` } : {};
                                        
                                        console.log("OWNER:", owner, "REPO:", repo);
                                        // Use the established architecture 8000 port
                                        const response = await axios.get(
                                            `http://localhost:8000/api/repos/${owner}/${repo}/branch-management?branch=feature/login&base_branch=main`,
                                            { headers, withCredentials: true }
                                        );
                                        
                                        navigate('/branch-management', { 
                                            state: { 
                                                owner, 
                                                repo,
                                                initialData: response.data 
                                            } 
                                        });
                                    } catch (error) {
                                        console.error("Failed to fetch branch management details:", error);
                                        // Navigate anyway so the page can show its empty/fallback state
                                        navigate('/branch-management', { 
                                            state: { 
                                                owner: apiRepos[0]?.owner?.login || 'Susmita-Dey', 
                                                repo: apiRepos[0]?.name || 'Netflix-Clone' 
                                            } 
                                        });
                                    }
                                }}
                                className="flex items-center gap-4 p-3 bg-[#22283a] rounded-lg border border-white/5 hover:border-white/10 transition-colors cursor-pointer"
                            >
                                <BranchManagementIcon />
                                <div className="flex flex-col">
                                    <span className="text-white text-sm font-bold">Branch Management</span>
                                    <span className="text-[#8b949e] text-xs">Switch, Create, and Merge Branches</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-3 bg-[#22283a] rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                                <PullRequestIcon />
                                <div className="flex flex-col">
                                    <span className="text-white text-sm font-bold">Pull Requests</span>
                                    <span className="text-[#8b949e] text-xs">Review, Comment, and Approve PRs</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-3 bg-[#22283a] rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                                <ClockIcon />
                                <div className="flex flex-col">
                                    <span className="text-white text-sm font-bold">Commit History</span>
                                    <span className="text-[#8b949e] text-xs">View and Compare Commits</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-3 bg-[#22283a] rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                                <DiffIcon />
                                <div className="flex flex-col">
                                    <span className="text-white text-sm font-bold">Diff & Changes</span>
                                    <span className="text-[#8b949e] text-xs">See Code Differences</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-3 bg-[#22283a] rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                                <FolderIcon />
                                <div className="flex flex-col">
                                    <span className="text-white text-sm font-bold">File Explorer</span>
                                    <span className="text-[#8b949e] text-xs">Browse Repo Files</span>
                                </div>
                            </div>

                        </div>
                        
                    </div>
                </div>

            </main>
        </div>
    );
}
