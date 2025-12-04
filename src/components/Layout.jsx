import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Database,
    Globe,
    Play,
    AlertTriangle,
    Server,
    Settings,
    Bell,
    ChevronDown,
    Box,
    Moon,
    Sun,
    LogOut,
    User,
    ArrowUpRight
} from 'lucide-react';

const Layout = () => {
    const location = useLocation();
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    return (
        <div className="flex h-screen bg-[var(--bg-app)] overflow-hidden font-['Inter']">
            {/* Sidebar */}
            <aside className={`${isSidebarCollapsed ? 'w-[80px]' : 'w-[280px]'} bg-white border-r border-transparent shadow-[4px_0_24px_rgba(0,0,0,0.02)] flex flex-col z-20 transition-all duration-300`}>
                {/* Logo */}
                <div className="h-[80px] flex items-center justify-between px-6">
                    <div className={`flex items-center gap-2.5 ${isSidebarCollapsed ? 'justify-center w-full' : ''}`}>
                        <div className="w-9 h-9 rounded-xl bg-[var(--primary)] flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
                            <Box size={20} strokeWidth={2.5} />
                        </div>
                        {!isSidebarCollapsed && (
                            <span className="text-xl font-bold font-['Outfit'] text-[var(--text-main)] tracking-tight">ScrapeLook</span>
                        )}
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
                    <NavItem to="/" icon={LayoutDashboard} label="Dashboard" collapsed={isSidebarCollapsed} />

                    {!isSidebarCollapsed && <div className="pt-3 pb-1.5 px-3 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Operations</div>}
                    <NavItem to="/scrapers" icon={Database} label="Scrapers" collapsed={isSidebarCollapsed} />
                    <NavItem to="/dataflow" icon={Box} label="Dataflow" collapsed={isSidebarCollapsed} />
                    <NavItem to="/sources" icon={Globe} label="Sources" collapsed={isSidebarCollapsed} />
                    <NavItem to="/jobs" icon={Play} label="Jobs" collapsed={isSidebarCollapsed} />

                    {!isSidebarCollapsed && <div className="pt-3 pb-1.5 px-3 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Monitoring</div>}
                    <NavItem to="/incidents" icon={AlertTriangle} label="Incidents" count={3} collapsed={isSidebarCollapsed} />
                    <NavItem to="/servers" icon={Server} label="Servers" collapsed={isSidebarCollapsed} />

                    {!isSidebarCollapsed && <div className="pt-3 pb-1.5 px-3 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider">System</div>}
                    <NavItem to="/settings" icon={Settings} label="Settings" collapsed={isSidebarCollapsed} />
                </nav>

                {/* Upgrade Plan (Sidebar Footer) */}
                {!isSidebarCollapsed && (
                    <div className="p-3 border-t border-[var(--border)]">
                        <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl p-4 text-white shadow-lg shadow-orange-500/20 relative overflow-hidden group">
                            <div className="absolute -top-2 -right-2 p-2 opacity-10 group-hover:opacity-20 transition-opacity transform rotate-12">
                                <Box size={60} />
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-base mb-1 font-['Outfit']">Get Premium!</h3>
                                <p className="text-orange-100 text-[11px] mb-3 leading-relaxed opacity-90">Unlock special features with our plan.</p>
                                <button className="w-full bg-white text-orange-600 text-[11px] font-bold py-2 rounded-lg shadow-sm hover:bg-orange-50 transition-colors flex items-center justify-center gap-1.5">
                                    Upgrade Now <ArrowUpRight size={12} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </aside>

            {/* Collapse Toggle Button - Centered vertically */}
            <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className={`fixed ${isSidebarCollapsed ? 'left-[68px]' : 'left-[268px]'} top-1/2 -translate-y-1/2 w-8 h-8 bg-white border-2 border-[var(--border)] rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] hover:bg-orange-50 shadow-lg transition-all z-50`}
            >
                <ChevronDown size={16} strokeWidth={2.5} className={`transform transition-transform ${isSidebarCollapsed ? 'rotate-90' : '-rotate-90'}`} />
            </button>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-[80px] bg-[var(--bg-app)] flex items-center justify-between px-8">
                    
                    {/* Left: Organization & Project in single curved rectangle */}
                    <div className="flex items-center gap-2 bg-white pl-3 pr-4 py-2.5 rounded-full border border-[var(--border)] shadow-sm">
                        {/* Organization */}
                        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity group">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                                SL
                            </div>
                            <span className="text-sm font-bold text-[var(--text-main)]">Searchlook</span>
                        </div>

                        <span className="text-[var(--text-muted)] text-sm font-light mx-1">/</span>

                        {/* Project */}
                        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity group">
                            <span className="text-sm font-semibold text-[var(--text-main)]">SL Scrapers</span>
                            <ChevronDown size={14} className="text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors" />
                        </div>
                    </div>

                    {/* Right: Actions & User - All in one curved rectangle */}
                    <div className="flex items-center gap-3 bg-white pl-4 pr-2 py-2.5 rounded-full border border-[var(--border)] shadow-sm">
                        
                        {/* Search Bar */}
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="Search..."
                                className="w-[200px] h-8 pl-9 pr-3 rounded-full bg-[var(--bg-app)] border-0 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:bg-orange-50 transition-all"
                            />
                            <svg 
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>

                        {/* Notifications */}
                        <button className="relative w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:bg-orange-50 transition-all group">
                            <Bell size={18} strokeWidth={2} className="group-hover:scale-110 transition-transform" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>

                        {/* Help/Info */}
                        <button className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:bg-orange-50 transition-all">
                            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M12 16v-4M12 8h.01"/>
                            </svg>
                        </button>

                        {/* Theme Toggle */}
                        <button 
                            onClick={() => setIsDark(!isDark)}
                            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--primary)] hover:bg-orange-50 transition-all group"
                        >
                            {isDark ? <Sun size={18} strokeWidth={2} className="group-hover:rotate-90 transition-transform duration-300" /> : <Moon size={18} strokeWidth={2} className="group-hover:-rotate-12 transition-transform duration-300" />}
                        </button>

                        {/* Divider */}
                        <div className="w-px h-6 bg-[var(--border)] mx-1"></div>

                        {/* User Profile Dropdown */}
                        <div className="relative">
                            <button 
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                className={`flex items-center gap-0 rounded-full transition-all ${isUserMenuOpen ? 'ring-2 ring-orange-300 ring-offset-2' : ''}`}
                            >
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-sm shadow-sm hover:shadow-md transition-shadow">
                                    AP
                                </div>
                            </button>

                            {/* Dropdown Menu */}
                            {isUserMenuOpen && (
                                <>
                                    <div 
                                        className="fixed inset-0 z-40" 
                                        onClick={() => setIsUserMenuOpen(false)}
                                    ></div>
                                    <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-xl border border-[var(--border)] p-2 z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                                        <div className="px-4 py-3 border-b border-[var(--border)] mb-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white font-bold text-base shadow-sm">
                                                    AP
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-bold text-[var(--text-main)] truncate">Admin Panel</p>
                                                    <p className="text-xs text-[var(--text-secondary)] truncate">admin@searchlook.mx</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-1 space-y-0.5">
                                            <button className="w-full text-left px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-orange-50 hover:text-[var(--primary)] rounded-xl flex items-center gap-3 transition-colors">
                                                <User size={16} /> Profile Settings
                                            </button>
                                            <button className="w-full text-left px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-orange-50 hover:text-[var(--primary)] rounded-xl flex items-center gap-3 transition-colors">
                                                <Settings size={16} /> Preferences
                                            </button>
                                        </div>
                                        <div className="h-px bg-[var(--border)] my-1 mx-2"></div>
                                        <div className="p-1">
                                            <button className="w-full text-left px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl flex items-center gap-3 transition-colors font-medium">
                                                <LogOut size={16} /> Sign Out
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-8 pt-0">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

const NavItem = ({ to, icon: Icon, label, count, collapsed }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `
      flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'} px-3 py-2.5 rounded-xl transition-all duration-200 group relative
      ${isActive
                ? 'bg-[var(--primary)] text-white shadow-lg shadow-orange-500/25 font-medium'
                : 'text-[var(--text-secondary)] hover:bg-orange-50 hover:text-[var(--primary)]'
            }
    `}
        title={collapsed ? label : ''}
    >
        <Icon size={18} strokeWidth={2} />
        {!collapsed && (
            <>
                <span className="flex-1 text-[13px]">{label}</span>
                {count && (
                    <span className={`
        text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center
        ${window.location.pathname.startsWith(to)
                            ? 'bg-white/20 text-white'
                            : 'bg-orange-100 text-[var(--primary)]'
                        }
      `}>
                        {count}
                    </span>
                )}
            </>
        )}
        {collapsed && count && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {count}
            </span>
        )}
    </NavLink>
);

export default Layout;