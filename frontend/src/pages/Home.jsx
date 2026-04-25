import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

// Helper components for Icons (to keep it dependency-free and matching the design)
const RocketIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
    </svg>
);

const FolderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>
    </svg>
);

const ActivityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
    </svg>
);

const BranchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
        <line x1="6" x2="6" y1="3" y2="15"></line>
        <circle cx="18" cy="6" r="3"></circle>
        <circle cx="6" cy="18" r="3"></circle>
        <path d="M18 9a9 9 0 0 1-9 9"></path>
    </svg>
);

const PullRequestIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-400">
        <circle cx="18" cy="18" r="3"></circle>
        <circle cx="6" cy="6" r="3"></circle>
        <path d="M13 6h3a2 2 0 0 1 2 2v7"></path>
        <line x1="6" x2="6" y1="9" y2="21"></line>
    </svg>
);

const CommitIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
        <circle cx="12" cy="12" r="3"></circle>
        <line x1="3" x2="9" y1="12" y2="12"></line>
        <line x1="15" x2="21" y1="12" y2="12"></line>
    </svg>
);

const TeamIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
);

const AnalyticsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
        <path d="M3 3v18h18"></path>
        <path d="m19 9-5 5-4-4-3 3"></path>
    </svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-300">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect>
        <line x1="16" x2="16" y1="2" y2="6"></line>
        <line x1="8" x2="8" y1="2" y2="6"></line>
        <line x1="3" x2="21" y1="10" y2="10"></line>
    </svg>
);

const NotificationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
    </svg>
);

// Generic Dashboard Widget Component
function DashboardCard({ title, icon, children, className = "", noPadding = false }) {
    return (
        <div className={`bg-[#060b19]/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 hover:border-white/20 hover:bg-[#060b19]/70 ${className}`}>
            <div className={`flex items-center gap-2 border-b border-white/5 bg-white/5 px-5 py-3`}>
                {icon}
                <h3 className="text-white font-semibold text-sm tracking-wide">{title}</h3>
            </div>
            <div className={`flex-1 ${noPadding ? '' : 'p-5'}`}>
                {children}
            </div>
        </div>
    );
}

export default function Home() {
    const location = useLocation();
    const navigate = useNavigate();
    const [recentRepos, setRecentRepos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // User data is retrieved from routing state, with a fallback
    const userData = location.state || { name: 'Alex' };

    useEffect(() => {
        const fetchInitialRepos = async () => {
            try {
                const response = await axios.get("http://localhost:8000/api/repos", { 
                    withCredentials: true 
                });
                setRecentRepos(response.data);
            } catch (error) {
                console.error("Error fetching initial repositories:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialRepos();
    }, []);

    const handleRepositoriesClick = async () => {
        // If not fetched yet, fallback re-fetch
        if (recentRepos.length === 0 && !isLoading) {
            try {
                const response = await axios.get("http://localhost:8000/api/repos", { withCredentials: true });
                navigate('/repositories', { state: { repos: response.data } });
                return;
            } catch (error) {
                console.error("Error fetching repositories list:", error);
            }
        }
        
        // Navigate using the already fetched list
        navigate('/repositories', { state: { repos: recentRepos } });
    };

    const handleActivityClick = async () => {
        try {
            // Replace URL with your actual API endpoint for listing activity/events
            const response = await axios.get("http://localhost:8000/api/activity", { 
                withCredentials: true 
            });
            console.log("Fetched activity data:", response.data);
            
            // Navigate to activity page and optionally pass the data
            navigate('/activity', { state: { activity: response.data } });
        } catch (error) {
            console.error("Error fetching activity data:", error);
            // Fallback navigation in case of error
            navigate('/activity');
        }
    };

    const handleLogout = () => {
        navigate("/");
    };

    return (
        <div
            className="min-h-screen w-full relative font-sans text-neutral-300 bg-[#050B14]"
            style={{
                // We use the image generated and copied into the public folder
                backgroundImage: 'url(/bg-space.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
            }}
        >
            {/* Nav Bar */}
            <nav className="w-full flex items-center justify-between px-8 py-4 bg-gradient-to-b from-[#02050D]/80 to-transparent backdrop-blur-sm z-50">
                <div className="flex items-center gap-12">
                    <div className="flex items-center gap-3 cursor-pointer">
                        <RocketIcon />
                        <span className="text-2xl font-bold text-white tracking-tight">GitPilot</span>
                    </div>

                    <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <li className="text-white border-b-2 border-indigo-500 pb-1 pb-[-4px] cursor-pointer">Dashboard</li>
                        <li className="hover:text-white transition-colors cursor-pointer" onClick={handleRepositoriesClick}>Repositories</li>
                        <li className="hover:text-white transition-colors cursor-pointer" onClick={handleActivityClick}>Activity</li>
                        <li className="hover:text-white transition-colors cursor-pointer">Settings</li>
                    </ul>
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">Hi, {userData.name}</span>
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border flex items-center justify-center border-white/20 cursor-pointer overflow-hidden shadow-lg">
                        <span className="text-white text-xs font-bold">{userData.name?.[0]?.toUpperCase() || 'U'}</span>
                    </div>
                    {/* Tiny logout button to make testing easy */}
                    <button onClick={handleLogout} className="text-xs text-neutral-400 hover:text-white ml-2 transition-colors">
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-[1400px] mx-auto px-6 py-8 flex flex-col gap-6">

                {/* Header */}
                <div className="text-center mb-8 mt-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-2">
                        Welcome to GitPilot!
                    </h1>
                    <p className="text-indigo-200/80 text-lg md:text-xl font-medium tracking-wide drop-shadow-md">
                        Your Visual Version Control Dashboard
                    </p>
                </div>

                {/* Dashboard Grid - Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                    {/* Recent Repositories */}
                    <DashboardCard title="Recent Repositories" icon={<FolderIcon />}>
                        <ul className="space-y-3">
                            {isLoading ? (
                                <li className="text-sm text-neutral-400 py-2 flex items-center">
                                    <svg className="w-4 h-4 text-indigo-500 animate-spin mr-2" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" /><path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8v8H4z" /></svg>
                                    Loading repos...
                                </li>
                            ) : recentRepos.length > 0 ? (
                                recentRepos.slice(0, 3).map((repo, i) => {
                                    const colors = [
                                        { bg: 'bg-blue-500/20', text: 'text-blue-400' },
                                        { bg: 'bg-indigo-500/20', text: 'text-indigo-400' },
                                        { bg: 'bg-emerald-500/20', text: 'text-emerald-400' }
                                    ];
                                    const color = colors[i % colors.length];
                                    return (
                                        <li key={repo.id} className="flex items-center gap-2 text-sm hover:text-white cursor-default transition-colors">
                                            <div className={`w-6 h-6 rounded-md ${color.bg} flex items-center justify-center ${color.text} text-xs shadow-inner`}>
                                                👤
                                            </div>
                                            <span className="truncate w-[180px]">{repo.name}</span>
                                        </li>
                                    );
                                })
                            ) : (
                                <li className="text-sm text-neutral-400 py-2">No repositories found.</li>
                            )}
                        </ul>
                        <button onClick={handleRepositoriesClick} className="mt-4 w-full py-1.5 text-xs font-medium text-indigo-300 bg-white/5 hover:bg-white/10 rounded transition-colors border border-white/5">
                            View All
                        </button>
                    </DashboardCard>

                    {/* Latest Activity */}
                    <DashboardCard title="Latest Activity" icon={<ActivityIcon />}>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-neutral-300">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                                Merged "feature-login"
                            </li>
                            <li className="flex items-center gap-2 text-sm text-neutral-300">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                                Commit: "Updated UI"
                            </li>
                            <li className="flex items-center gap-2 text-sm text-neutral-300">
                                <div className="w-2 h-2 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]"></div>
                                Opened New Issue
                            </li>
                        </ul>
                        <button onClick={handleActivityClick} className="mt-4 w-full py-1.5 text-xs font-medium text-indigo-300 bg-white/5 hover:bg-white/10 rounded transition-colors border border-white/5">
                            View All
                        </button>
                    </DashboardCard>

                    {/* Your Branches */}
                    <DashboardCard title="Your Branches" icon={<BranchIcon />}>
                        <ul className="space-y-3">
                            <li className="flex items-center justify-between text-sm group cursor-pointer">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                                    <span className="group-hover:text-white transition-colors">feature-login</span>
                                </div>
                            </li>
                            <li className="flex items-center justify-between text-sm group cursor-pointer">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                                    <span className="group-hover:text-white transition-colors">bugfix/api</span>
                                </div>
                            </li>
                            <li className="flex items-center justify-between text-sm group cursor-pointer">
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                                    <span className="group-hover:text-white transition-colors">new-landing-page</span>
                                </div>
                            </li>
                        </ul>
                        <button className="mt-4 w-full py-1.5 text-xs font-medium text-indigo-300 bg-white/5 hover:bg-white/10 rounded transition-colors border border-white/5 flex items-center justify-center gap-1">
                            Manage
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </button>
                    </DashboardCard>

                    {/* Pull Requests */}
                    <DashboardCard title="Pull Requests" icon={<PullRequestIcon />}>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                                <span className="text-white font-medium">2</span> Open
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.8)]"></div>
                                <span className="text-white font-medium">1</span> In Review
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]"></div>
                                <span className="text-white font-medium">5</span> Merged
                            </li>
                        </ul>
                        <button className="mt-4 w-full py-1.5 text-xs font-medium text-indigo-300 bg-white/5 hover:bg-white/10 rounded transition-colors border border-white/5 flex items-center justify-center gap-1">
                            View Pull Requests
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </button>
                    </DashboardCard>

                </div>

                {/* Dashboard Grid - Row 2 */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                    {/* Branch Overview (Takes 1 col, could be 2 if wider, but let's stick to 1 for this layout) */}
                    <DashboardCard title="Branch Overview" icon={<BranchIcon />} className="lg:col-span-1">
                        <div className="h-40 w-full relative pt-4 pb-2 pr-4 ml-2">
                            {/* Faux Git Graph Representation */}

                            {/* Main Branch Line */}
                            <div className="absolute top-1/2 left-0 w-full h-[3px] bg-indigo-500 rounded-full"></div>

                            {/* Feature Branch path */}
                            <svg className="absolute top-0 left-0 w-full h-full" preserveAspectRatio="none">
                                <path d="M 40,80 Q 60,80 80,40 T 160,40 T 200,80" fill="none" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
                                <path d="M 120,80 Q 140,80 160,120 T 220,120 T 260,80" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
                            </svg>

                            {/* Commits (Nodes) */}
                            <div className="absolute top-1/2 left-4 w-4 h-4 -mt-2 bg-indigo-400 rounded-full border-4 border-[#050B14] shadow-[0_0_10px_rgba(129,140,248,0.8)]"></div>
                            <div className="absolute top-1/2 left-24 w-4 h-4 -mt-2 bg-indigo-400 rounded-full border-4 border-[#050B14] shadow-[0_0_10px_rgba(129,140,248,0.8)]"></div>

                            <div className="absolute top-[calc(50%-40px)] left-20 w-4 h-4 -mt-2 bg-yellow-400 rounded-full border-4 border-[#050B14] shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>
                            <div className="absolute top-[calc(50%+40px)] left-40 w-4 h-4 -mt-2 bg-emerald-400 rounded-full border-4 border-[#050B14] shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>

                            <div className="absolute top-[calc(50%-40px)] left-52 w-4 h-4 -mt-2 bg-yellow-400 rounded-full border-4 border-[#050B14] shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>

                            <div className="absolute top-1/2 right-8 w-4 h-4 -mt-2 bg-red-500 rounded-full border-4 border-[#050B14] shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                        </div>
                    </DashboardCard>

                    {/* Commit History */}
                    <DashboardCard title="Commit History" icon={<CommitIcon />} noPadding className="lg:col-span-1">
                        <div className="divide-y divide-white/5 max-h-[220px] overflow-y-auto">
                            {[
                                { user: 'AM', text: 'Merge feature-login', hash: '22A105', added: 12, removed: 4 },
                                { user: 'SB', text: 'Commit "Updated UI"', hash: '20A205', added: 45, removed: 12 },
                                { user: 'RJ', text: 'Opened New Issue', hash: '19A102', added: 0, removed: 0 },
                                { user: 'AM', text: 'Fix build pipeline', hash: '18A5G1', added: 2, removed: 1 },
                            ].map((commit, i) => (
                                <div key={i} className="flex flex-col gap-1 p-3 hover:bg-white/5 transition-colors cursor-pointer group">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-[#050B14] text-[10px] font-bold">
                                                {commit.user}
                                            </div>
                                            <span className="text-sm font-medium text-neutral-200 truncate max-w-[150px]">{commit.text}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-neutral-400 font-mono">{commit.hash}</span>
                                            <div className="flex gap-1 text-[10px] bg-white/5 px-2 py-0.5 rounded">
                                                <span className="text-emerald-400">+{commit.added}</span>
                                                <span className="text-red-400">-{commit.removed}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-3 border-t border-white/5">
                            <button className="w-full py-1.5 text-xs font-medium text-indigo-300 bg-white/5 hover:bg-white/10 rounded transition-colors border border-white/5 flex items-center justify-center gap-1">
                                View Full History
                            </button>
                        </div>
                    </DashboardCard>

                    {/* Team Activity Image/Illustration Placeholder */}
                    <DashboardCard title="Team Activity" icon={<TeamIcon />} className="lg:col-span-1" noPadding>
                        <div className="h-full w-full bg-gradient-to-br from-indigo-900/40 to-blue-900/40 relative overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                            <div className="flex -space-x-2 overflow-hidden mb-4">
                                <div className="inline-block h-10 w-10 rounded-full bg-blue-500 border-2 border-[#0d1326] flex items-center justify-center text-xs font-bold text-white shadow-lg">A</div>
                                <div className="inline-block h-10 w-10 rounded-full bg-purple-500 border-2 border-[#0d1326] flex items-center justify-center text-xs font-bold text-white shadow-lg">B</div>
                                <div className="inline-block h-10 w-10 rounded-full bg-emerald-500 border-2 border-[#0d1326] flex items-center justify-center text-xs font-bold text-white shadow-lg">C</div>
                            </div>
                            <p className="text-sm text-neutral-200 font-medium z-10">Your team is active right now!</p>
                            <p className="text-xs text-neutral-400 mt-1 z-10">3 members online working on the UI.</p>

                            {/* Abstract decorative elements */}
                            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-indigo-500/20 rounded-full blur-xl"></div>
                            <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-500/10 rounded-full blur-xl"></div>
                        </div>
                    </DashboardCard>

                </div>

                {/* Dashboard Grid - Row 3 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <DashboardCard title="Code Analytics" icon={<AnalyticsIcon />}>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-neutral-400">Code Stats & Insights</span>
                            <div className="w-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                        </div>
                    </DashboardCard>

                    <DashboardCard title="Project Timeline" icon={<CalendarIcon />}>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-neutral-400">Milestones & Sprints</span>
                            <div className="flex gap-1">
                                <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
                                <span className="w-1.5 h-1.5 bg-orange-400 rounded-full shadow-[0_0_5px_rgba(251,146,60,0.8)]"></span>
                                <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></span>
                            </div>
                        </div>
                    </DashboardCard>

                    <DashboardCard title="Notifications" icon={<NotificationIcon />}>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-neutral-400">Alerts & Updates</span>
                            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.8)]"></span>
                        </div>
                    </DashboardCard>

                </div>

            </main>
        </div>
    );
}
