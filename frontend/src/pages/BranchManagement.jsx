import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

// Icons 
const RocketIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
    </svg>
);

const BranchIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
);

const PullRequestIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <path d="M13 6h3a2 2 0 0 1 2 2v7" />
        <line x1="6" y1="9" x2="6" y2="21" />
    </svg>
);

const FileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
    </svg>
);

const FolderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
);

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
    </svg>
);

export default function BranchManagement() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const owner = location.state?.owner || "demo-owner";
    const repo = location.state?.repo || "demo-repo";

    const [currentBranch, setCurrentBranch] = useState("feature/login");
    const [baseBranch, setBaseBranch] = useState("main");
    const [showBranchSelector, setShowBranchSelector] = useState(false);
    
    const [data, setData] = useState(() => {
        const initial = location.state?.initialData || {};
        return {
            branches: initial.branches || [],
            commits: initial.commits || [],
            compare: initial.compare || { ahead_by: 0, behind_by: 0, status: "identical" }
        };
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBranchData = async () => {
            setLoading(true);
            try {
                // Fetch the aggregated API
                const token = document.cookie
                    .split('; ')
                    .find(row => row.startsWith('token='))
                    ?.split('=')[1];
                    
                const headers = token ? { Authorization: `Bearer ${token}` } : {};
                
                const response = await axios.get(
                    `http://localhost:8000/api/repos/${owner}/${repo}/branch-management?branch=${currentBranch}&base_branch=${baseBranch}`,
                    { headers, withCredentials: true }
                );
                
                // Add defensive checks in case the backend returns partial data
                const apiData = response.data || {};
                setData({
                    branches: apiData.branches || [],
                    commits: apiData.commits || [],
                    compare: apiData.compare || { ahead_by: 0, behind_by: 0, status: "unknown" }
                });
            } catch (error) {
                console.error("Error fetching branch data:", error);
                // Fallback dummy data for visualization purposes if backend isn't reachable
                setData({
                    branches: [
                        { name: "main", commit: { sha: "abc1" } },
                        { name: "feature/login", commit: { sha: "def2" } },
                        { name: "dev", commit: { sha: "ghi3" } },
                        { name: "feature/ui-update", commit: { sha: "jkl4" } }
                    ],
                    commits: [
                        { sha: "def2", commit: { message: "Added login page", author: { name: "Alex", date: new Date().toISOString() } } },
                        { sha: "xxx", commit: { message: "Create login component", author: { name: "Alex", date: new Date(Date.now() - 3 * 86400000).toISOString() } } }
                    ],
                    compare: { ahead_by: 3, behind_by: 0, status: "ahead" }
                });
            } finally {
                setLoading(false);
            }
        };

        fetchBranchData();
    }, [owner, repo, currentBranch, baseBranch]);

    // Format relative date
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

    return (
        <div className="min-h-screen w-full relative font-sans text-neutral-300 bg-[#161b2c]">
            {/* Nav Bar */}
            <nav className="w-full h-[60px] flex items-center justify-between px-6 border-b border-white/5 bg-[#1e2336]">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/home')}>
                        <RocketIcon />
                        <span className="text-xl font-bold text-white tracking-tight">GitPilot</span>
                    </div>
                    <div className="h-4 w-px bg-white/20 mx-1"></div>
                    <span className="text-[14px] font-bold text-white cursor-pointer hover:text-white/80 transition-colors" onClick={() => navigate('/repositories')}>
                        Branch Management
                    </span>
                    <span className="text-white/50 text-[18px]">··</span>
                </div>

                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-md hover:bg-white/5 transition-colors text-sm font-medium">
                        <BranchIcon />
                        Switch Branch
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-md hover:bg-white/5 transition-colors text-sm font-medium">
                        <span className="text-lg leading-none mb-0.5">+</span>
                        Create Branch
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-[#2d5c48] bg-[#1a382d] text-emerald-400 rounded-md hover:bg-[#254b3c] transition-colors text-sm font-medium">
                        <BranchIcon />
                        Merge Branch
                    </button>
                    <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-xs font-bold ml-2">UN</div>
                </div>
            </nav>

            {/* Main Content Layout */}
            <main className="w-full flex h-[calc(100vh-60px)]">
                
                {/* Left Sidebar */}
                <div className="w-[280px] border-r border-white/5 flex flex-col pt-6 pb-4">
                    <h1 className="text-2xl font-bold text-white tracking-tight mb-8 px-6">Branch Management</h1>
                    
                    <div className="mb-8">
                        <div className="px-6 mb-2">
                            <button className="flex items-center gap-3 py-2 px-3 w-full rounded-md text-sm font-medium hover:bg-white/5 text-slate-300">
                                <BranchIcon />
                                <span>Branch List</span>
                            </button>
                        </div>
                        <div className="px-6 mb-2">
                            <button className="flex items-center gap-3 py-2 px-3 w-full rounded-md text-sm font-medium hover:bg-white/5 text-slate-300">
                                <PullRequestIcon />
                                <span>Pull Requests</span>
                            </button>
                        </div>
                        <div className="px-6 mb-2">
                            <button className="flex items-center gap-3 py-2 px-3 w-full rounded-md text-sm font-medium hover:bg-white/5 text-slate-300">
                                <ClockIcon />
                                <span>Commit History</span>
                            </button>
                        </div>
                        <div className="px-6 mb-2">
                            <button className="flex items-center gap-3 py-2 px-3 w-full rounded-md text-sm font-medium hover:bg-white/5 text-slate-300">
                                <FileIcon />
                                <span>Diff & Changes</span>
                            </button>
                        </div>
                        <div className="px-6 mb-2">
                            <button className="flex items-center gap-3 py-2 px-3 w-full rounded-md text-sm font-medium hover:bg-white/5 text-slate-300">
                                <FolderIcon />
                                <span>File Explorer</span>
                            </button>
                        </div>
                    </div>

                    <div className="px-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold text-white">Branch List</h3>
                            <button className="text-slate-400 hover:text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                            </button>
                        </div>
                        
                        <div className="flex flex-col gap-1 overflow-y-auto max-h-[300px]">
                            {loading ? (
                                <div className="text-xs text-slate-500 py-2">Loading branches...</div>
                            ) : data.branches.map((b) => (
                                <button 
                                    key={b.name}
                                    onClick={() => setCurrentBranch(b.name)}
                                    className={`flex items-center gap-3 p-2 rounded-md text-sm transition-colors ${
                                        currentBranch === b.name 
                                        ? "bg-[#252f50] border-l-2 border-indigo-500 text-white" 
                                        : "hover:bg-white/5 text-slate-300"
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <BranchIcon />
                                        <span>{b.name}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Center Column */}
                <div className="flex-1 flex flex-col p-6 overflow-y-auto">
                    
                    {/* Branch Selector Header */}
                    <div className="flex items-center justify-center mb-6">
                        <div 
                            className="bg-[#1b2133] border border-white/10 rounded-lg px-4 py-2 flex items-center justify-between w-[400px] cursor-pointer relative"
                            onClick={() => setShowBranchSelector(!showBranchSelector)}
                        >
                            <span className="text-slate-300 text-sm">
                                Current Branch: <span className="text-white font-semibold ml-1">{currentBranch}</span>
                            </span>
                            <button className="text-slate-400 hover:text-white" onClick={(e) => { e.stopPropagation(); setShowBranchSelector(false); }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            </button>

                            {/* Dropdown popup */}
                            {showBranchSelector && (
                                <div className="absolute top-12 left-0 w-[400px] bg-[#22283a] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
                                    <div className="p-4 border-b border-white/5 flex justify-between items-center">
                                        <h3 className="text-white font-bold text-sm">Select Branch</h3>
                                        <button onClick={() => setShowBranchSelector(false)} className="text-slate-400 hover:text-white">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                                        </button>
                                    </div>
                                    <div className="p-4 flex flex-col gap-3">
                                        <div className="flex flex-col gap-2 mt-2 max-h-[150px] overflow-y-auto">
                                            {data.branches.map(b => (
                                                <label key={b.name} className="flex items-center gap-2 cursor-pointer hover:bg-white/5 p-1 rounded">
                                                    <input 
                                                        type="radio" 
                                                        name="branch" 
                                                        className="accent-indigo-500" 
                                                        checked={currentBranch === b.name}
                                                        onChange={() => {
                                                            setCurrentBranch(b.name);
                                                            setShowBranchSelector(false);
                                                        }}
                                                    />
                                                    <span className="text-sm text-slate-200">{b.name}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Commit Graph / Progress Visualization Mockup */}
                    <div className="bg-[#1b2133] border border-white/5 rounded-xl p-6 mb-6 flex flex-col gap-6 relative">
                        {/* Branch Title */}
                        <div className="flex items-center gap-2">
                            <BranchIcon />
                            <span className="text-lg font-bold text-white">{baseBranch}</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="m6 9 6 6 6-6"/></svg>
                        </div>
                        
                        {/* Visual Node Tree Mockup using CSS mapping */}
                        <div className="h-40 relative flex items-center shrink-0">
                            {/* Main branch line */}
                            <div className="absolute top-[80px] left-[40px] right-[60px] h-[2px] bg-indigo-500/30"></div>
                            
                            {data.compare.ahead_by > 0 && (
                                <>
                                    <div className="absolute top-[80px] left-[200px] w-[50px] h-[30px] border-b-2 border-l-2 border-indigo-400 rounded-bl-xl origin-bottom-left" style={{ transform: "translateY(2px)" }}></div>
                                    <div className="absolute top-[112px] left-[250px] right-[100px] h-[2px] bg-indigo-400"></div>
                                    <div className="absolute top-[106px] left-[250px] w-3 h-3 rounded-full bg-indigo-400 border-2 border-[#1b2133] z-10"></div>
                                    <div className="absolute top-[106px] left-[400px] w-3 h-3 rounded-full bg-purple-500 border-2 border-[#1b2133]"></div>
                                </>
                            )}

                            {/* Node markers base branch */}
                            <div className="absolute top-[74px] left-[50px] w-3 h-3 rounded-full bg-yellow-500 border-2 border-[#1b2133]"></div>
                            <div className="absolute top-[74px] left-[100px] w-3 h-3 rounded-full bg-blue-500 border-2 border-[#1b2133]"></div>
                            <div className="absolute top-[74px] left-[200px] w-3 h-3 rounded-full bg-slate-400 border-2 border-[#1b2133]"></div>
                            
                            {/* Selected Commit Detail Mockup */}
                            {data.commits.length > 0 && (
                                <div className="absolute top-[96px] left-[280px] bg-[#22283a] border border-white/5 rounded-lg p-2.5 flex items-center gap-3 z-20 shadow-lg min-w-[200px]">
                                    <img src={`https://ui-avatars.com/api/?name=${data.commits[0].commit?.author?.name || 'User'}&background=random`} className="w-6 h-6 rounded-full" />
                                    <div className="flex flex-col">
                                        <span className="text-white text-xs font-bold font-mono">{(data.commits[0].sha || "").substring(0,6)} <span className="text-slate-400 font-sans font-normal ml-1 truncate max-w-[120px] inline-block align-bottom">• {data.commits[0].commit?.message}</span></span>
                                        <span className="text-[10px] text-slate-500">Latest commit on {currentBranch}</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Middle Activity Row */}
                        <div className="bg-[#111522] border border-white/5 rounded-lg p-4 flex items-center justify-between">
                            <span className="text-sm font-bold text-white">Practise log</span>
                            <div className="flex items-center gap-2">
                                <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden flex">
                                    <div className="w-1/3 bg-yellow-500 h-full"></div>
                                    <div className="w-1/3 bg-indigo-500 h-full"></div>
                                    <div className="w-1/3 bg-emerald-500 h-full"></div>
                                </div>
                                <span className="text-xs text-slate-400 ml-2">sour: 7 Fests! 2</span>
                            </div>
                        </div>

                        {/* Commits List Below */}
                        <div className="mt-4 flex flex-col gap-4 relative">
                            {/* Connecting vertical line */}
                            <div className="absolute left-[8px] top-4 bottom-4 w-px bg-white/10"></div>
                            
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex flex-col">
                                    <span className="text-white text-sm font-medium flex items-center gap-1.5">
                                        <div className="w-4 h-4 rounded-full bg-indigo-500/20 flex items-center justify-center text-[10px] text-indigo-400 font-bold border border-indigo-500">{data.compare.ahead_by}</div>
                                        {data.compare.ahead_by} commits ahead, <span className="text-slate-400 font-normal">{data.compare.behind_by} commits behind {baseBranch} branch</span>
                                    </span>
                                </div>
                                <button className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm text-white hover:bg-white/10">Edit</button>
                            </div>

                            {/* Commit Items (Mapped dynamically) */}
                            {loading ? (
                                <div className="ml-8 text-sm text-slate-400 py-4">Loading commits...</div>
                            ) : data.commits.length === 0 ? (
                                <div className="ml-8 text-sm text-slate-400 py-4">No recent commits found.</div>
                            ) : (
                                data.commits.map((commitObj, i) => (
                                    <div key={commitObj.sha || i} className={`flex items-center justify-between py-2 px-4 rounded-xl ml-2 relative group transition ${i === 0 ? 'bg-[#252f50] border border-indigo-500/30 shadow-lg hover:bg-[#2a365b]' : 'hover:bg-white/5'}`}>
                                        <div className={`absolute -left-[14px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[#1b2133] z-10 flex items-center justify-center ${i === 0 ? 'bg-indigo-500' : 'bg-slate-600'}`}>
                                            {i === 0 && <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <img src={`https://ui-avatars.com/api/?name=${commitObj.commit?.author?.name || 'User'}&background=ebdcdc&color=333`} className="w-8 h-8 rounded-full" />
                                            <div className="flex flex-col">
                                                <span className="text-white font-bold text-sm max-w-[300px] truncate">{commitObj.commit?.message}</span>
                                                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                                    {i === 0 && <span className="w-2 h-2 rounded-full bg-yellow-500"></span>}
                                                    {commitObj.commit?.author?.name || 'Unknown Author'}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                                            {timeAgo(commitObj.commit?.author?.date)}
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="w-[300px] border-l border-white/5 flex flex-col p-6 overflow-y-auto shrink-0">
                    
                    <h3 className="text-white font-bold text-[15px] mb-4">Actions</h3>
                    
                    <div className="flex flex-col gap-3 mb-10">
                        <button className="flex items-center gap-3 p-3 bg-[#22283a] rounded-lg border border-white/5 hover:border-white/10 transition-colors w-full">
                            <BranchIcon />
                            <span className="text-sm font-medium text-white">Switch Branch</span>
                        </button>
                        
                        <button className="flex items-center gap-3 p-3 bg-[#22283a] rounded-lg border border-white/5 hover:border-white/10 transition-colors w-full">
                            <span className="text-lg leading-none">+</span>
                            <span className="text-sm font-medium text-white">Create Branch</span>
                        </button>
                        
                        <button className="flex items-center gap-3 p-3 bg-[#1a382d] rounded-lg border border-[#2d5c48] hover:bg-[#254b3c] transition-colors w-full">
                            <BranchIcon className="text-emerald-400" />
                            <span className="text-sm font-medium text-emerald-400 w-[16px] h-[16px] flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15" /><circle cx="18" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M18 9a9 9 0 0 1-9 9" /></svg>
                            </span>
                            <span className="text-sm font-medium text-emerald-400 font-bold ml-1">Merge Branch</span>
                        </button>
                    </div>

                    
                    {/* Merge Branch Panel */}
                    <div className="bg-[#1b2133] rounded-xl border border-white/10 flex flex-col p-5">
                        <h3 className="text-white font-bold text-[15px] mb-4">Merge Branch</h3>
                        
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-slate-400">From:</label>
                                <div className="relative">
                                    <select 
                                        className="w-full bg-[#161b2c] border border-white/10 text-white text-sm rounded-md pl-3 pr-8 py-2.5 appearance-none outline-none focus:border-emerald-500"
                                        value={currentBranch}
                                        onChange={(e) => setCurrentBranch(e.target.value)}
                                    >
                                        {data.branches.map(b => (
                                            <option key={b.name} value={b.name}>{b.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-3 top-3 pointer-events-none text-slate-400">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-slate-400">Into:</label>
                                <div className="relative">
                                    <select 
                                        className="w-full bg-[#161b2c] border border-white/10 text-white text-sm rounded-md pl-3 pr-8 py-2.5 appearance-none outline-none focus:border-emerald-500"
                                        value={baseBranch}
                                        onChange={(e) => setBaseBranch(e.target.value)}
                                    >
                                        {data.branches.map(b => (
                                            <option key={b.name} value={b.name}>{b.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-3 top-3 pointer-events-none text-slate-400">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm font-medium text-white">Status:</span>
                                <span className={`text-sm ${data.compare.status === 'clean' || data.compare.status === 'ahead' ? 'text-emerald-500' : 'text-slate-500'}`}>
                                    {data.compare.status || "Checking..."}
                                </span>
                            </div>
                            
                            <button className="w-full py-2.5 mt-2 bg-[#1b2133] border border-white/10 rounded-md text-slate-300 text-sm hover:bg-white/5 transition-colors">
                                -- Preview Changes
                            </button>

                            <button className="w-full py-3 bg-gradient-to-r from-emerald-600 to-[#1a382d] hover:to-emerald-800 text-white font-bold rounded-lg mt-2 transition-all shadow-lg border border-emerald-500/30">
                                Merge Branch
                            </button>
                        </div>
                    </div>

                    
                    <h3 className="text-white font-bold text-[15px] mt-8 mb-4">Dangerous Actions</h3>
                    
                    <div className="flex flex-col gap-3">
                        <button className="flex items-center gap-3 p-3 bg-[#3a2228] rounded-lg border border-red-500/20 hover:bg-[#4a2228] transition-colors w-full mt-2">
                           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-400"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                            <span className="text-sm font-medium text-red-400">Delete Branch</span>
                        </button>
                    </div>

                </div>

            </main>
        </div>
    );
}
