import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Server, Activity, Cpu, HardDrive, Terminal, RotateCw, StopCircle, Users, Bell, AlertTriangle, Eye, CheckCircle, XCircle, Download, Filter, ChevronDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const ServerDetail = () => {
    const [logFilter, setLogFilter] = useState('All');
    const logContainerRef = useRef(null);

    const cpuData = [
        { time: '00:00', value: 32 }, { time: '02:00', value: 35 }, { time: '04:00', value: 28 },
        { time: '06:00', value: 40 }, { time: '08:00', value: 55 }, { time: '10:00', value: 65 },
        { time: '12:00', value: 78 }, { time: '14:00', value: 45 }, { time: '16:00', value: 48 },
        { time: '18:00', value: 52 }, { time: '20:00', value: 42 }, { time: '22:00', value: 38 }
    ];

    const ramData = [
        { time: '00:00', value: 48 }, { time: '02:00', value: 52 }, { time: '04:00', value: 50 },
        { time: '06:00', value: 58 }, { time: '08:00', value: 68 }, { time: '10:00', value: 75 },
        { time: '12:00', value: 91 }, { time: '14:00', value: 62 }, { time: '16:00', value: 65 },
        { time: '18:00', value: 70 }, { time: '20:00', value: 60 }, { time: '22:00', value: 55 }
    ];

    const gpuData = [
        { time: '00:00', value: 5 }, { time: '02:00', value: 8 }, { time: '04:00', value: 6 },
        { time: '06:00', value: 12 }, { time: '08:00', value: 18 }, { time: '10:00', value: 25 },
        { time: '12:00', value: 45 }, { time: '14:00', value: 15 }, { time: '16:00', value: 20 },
        { time: '18:00', value: 22 }, { time: '20:00', value: 15 }, { time: '22:00', value: 10 }
    ];

    const storageData = [
        { day: 'Nov 28', value: 1.6 }, { day: 'Nov 29', value: 1.8 }, { day: 'Nov 30', value: 2.0 },
        { day: 'Dec 1', value: 2.1 }, { day: 'Dec 2', value: 2.2 }, { day: 'Dec 3', value: 2.3 },
        { day: 'Dec 4', value: 2.4 }
    ];

    const jumpToFirstError = () => {
        if (logContainerRef.current) {
            const errorElement = logContainerRef.current.querySelector('.log-error');
            if (errorElement) {
                errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    };

    const filterLogs = (level) => {
        if (logFilter === 'All') return true;
        if (logFilter === 'Errors Only') return level === 'ERROR';
        if (logFilter === 'Warnings Only') return level === 'WARN';
        if (logFilter === 'Errors + Warnings') return level === 'ERROR' || level === 'WARN';
        if (logFilter === 'Info Only') return level === 'INFO';
        return true;
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="card bg-gradient-to-br from-slate-50 to-slate-100/50 border-2 border-slate-200">
                <div className="flex items-start gap-4 mb-4">
                    <Link to="/servers" className="p-2 hover:bg-white rounded-full text-secondary transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <Server size={24} className="text-[var(--text-secondary)]" />
                            <h1 className="text-2xl font-bold text-main">scrapyd-prod-1</h1>
                        </div>
                        <div className="flex items-center gap-3 mb-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle size={14} className="text-emerald-600" />
                                Healthy
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
                                <Server size={14} />
                                Scrapyd
                            </span>
                            <span className="text-sm text-secondary font-mono bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                                http://192.168.1.10:6800
                            </span>
                            <span className="text-sm text-secondary">
                                Uptime: <span className="font-semibold text-main">14d 2h</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-4 border-t border-slate-200">
                    <button className="btn btn-sm bg-blue-500 hover:bg-blue-600 text-white gap-2 shadow-sm">
                        <RotateCw size={14} />
                        Restart
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <StopCircle size={14} />
                        Stop
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Terminal size={14} />
                        Login (SSH)
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Users size={14} />
                        Reassign Scrapers
                    </button>
                    <button className="btn btn-sm btn-outline gap-2 text-[var(--primary)]">
                        <Bell size={14} />
                        Configure Alerts
                    </button>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <MetricCard title="Active Jobs" value="3" color="text-[var(--primary)]" />
                <MetricCard 
                    title="CPU Usage" 
                    value="45%" 
                    subtitle="vs 38% avg" 
                    color="text-blue-600"
                    trend="up"
                />
                <MetricCard 
                    title="RAM Usage" 
                    value="62%" 
                    subtitle="vs 55% avg" 
                    color="text-purple-600"
                    trend="up"
                />
                <MetricCard 
                    title="GPU Usage" 
                    value="-" 
                    subtitle="N/A" 
                    color="text-emerald-600"
                />
                <MetricCard 
                    title="Storage" 
                    value="2.4 GB" 
                    subtitle="/ 120 GB" 
                    color="text-amber-600"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MetricCard 
                    title="Uptime (30d)" 
                    value="99.8%" 
                    subtitle="vs 99.5% avg" 
                    color="text-emerald-600"
                />
                <MetricCard 
                    title="Last Seen" 
                    value="1m ago" 
                    color="text-slate-600"
                />
                <MetricCard 
                    title="Attached Scrapers" 
                    value="12" 
                    subtitle="scrapers" 
                    color="text-[var(--primary)]"
                />
            </div>

            {/* Resource Graphs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* CPU Usage Graph */}
                <div className="card">
                    <h3 className="text-sm font-bold text-main uppercase mb-4">CPU Usage (24h)</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={cpuData}>
                                <defs>
                                    <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis 
                                    dataKey="time" 
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <YAxis 
                                    domain={[0, 100]}
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: 'white', 
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '12px'
                                    }}
                                    formatter={(value) => [`${value}%`, 'CPU']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#cpuGradient)" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 text-xs text-[var(--text-secondary)]">
                        Current: <span className="font-semibold text-main">45%</span> | Peak: <span className="font-semibold text-main">78%</span> at 14:32
                    </div>
                </div>

                {/* RAM Usage Graph */}
                <div className="card">
                    <h3 className="text-sm font-bold text-main uppercase mb-4">RAM Usage (24h)</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={ramData}>
                                <defs>
                                    <linearGradient id="ramGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis 
                                    dataKey="time" 
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <YAxis 
                                    domain={[0, 100]}
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: 'white', 
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '12px'
                                    }}
                                    formatter={(value) => [`${value}%`, 'RAM']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#ramGradient)" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 text-xs text-[var(--text-secondary)]">
                        Current: <span className="font-semibold text-main">62%</span> | Peak: <span className="font-semibold text-main">91%</span> at 03:15
                    </div>
                </div>

                {/* GPU Usage Graph */}
                <div className="card">
                    <h3 className="text-sm font-bold text-main uppercase mb-4">GPU Usage (24h)</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={gpuData}>
                                <defs>
                                    <linearGradient id="gpuGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis 
                                    dataKey="time" 
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <YAxis 
                                    domain={[0, 100]}
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: 'white', 
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '12px'
                                    }}
                                    formatter={(value) => [`${value}%`, 'GPU']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#gpuGradient)" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 text-xs text-[var(--text-secondary)]">
                        Current: <span className="font-semibold text-main">15%</span> | Peak: <span className="font-semibold text-main">45%</span> at 10:22
                    </div>
                </div>

                {/* Storage Graph */}
                <div className="card">
                    <h3 className="text-sm font-bold text-main uppercase mb-4">Storage (7d Trend)</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={storageData}>
                                <defs>
                                    <linearGradient id="storageGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis 
                                    dataKey="day" 
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <YAxis 
                                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
                                    axisLine={{ stroke: 'var(--border)' }}
                                />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: 'white', 
                                        border: '1px solid var(--border)',
                                        borderRadius: '8px',
                                        fontSize: '12px'
                                    }}
                                    formatter={(value) => [`${value} GB`, 'Used']}
                                />
                                <Area type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#storageGradient)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-3 text-xs text-[var(--text-secondary)]">
                        Growth rate: <span className="font-semibold text-main">+0.8 GB/day</span>
                    </div>
                </div>
            </div>

            {/* Downtime History */}
            <div className="card">
                <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                    <Activity size={18} className="text-[var(--primary)]" />
                    Downtime History (Last 30 Days)
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50 border-b border-[var(--border)]">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">Date</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">Duration</th>
                                <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">Cause</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                            <tr className="hover:bg-slate-50">
                                <td className="px-4 py-3 text-[var(--text-secondary)]">Jan 10</td>
                                <td className="px-4 py-3 font-medium">2h 15m</td>
                                <td className="px-4 py-3 text-[var(--text-secondary)]">Planned maintenance</td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="px-4 py-3 text-[var(--text-secondary)]">Jan 3</td>
                                <td className="px-4 py-3 font-medium">45m</td>
                                <td className="px-4 py-3 text-[var(--text-secondary)]">Network outage</td>
                            </tr>
                            <tr className="hover:bg-slate-50">
                                <td className="px-4 py-3 text-[var(--text-secondary)]">Dec 28</td>
                                <td className="px-4 py-3 font-medium">10m</td>
                                <td className="px-4 py-3 text-[var(--text-secondary)]">Server restart (auto-recovery)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="mt-4 pt-4 border-t border-[var(--border)] text-sm">
                    <span className="text-[var(--text-secondary)]">Total downtime:</span>
                    <span className="font-bold text-main ml-2">3h 10m</span>
                    <span className="text-[var(--text-muted)] ml-2">(0.4% of 30 days)</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Scrapers Running on Server */}
                <div className="card">
                    <h3 className="font-bold text-main mb-4">Scrapers Running on This Server</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 border-b border-[var(--border)]">
                                <tr>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Scraper</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Env</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Last Run</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Records</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Status</th>
                                    <th className="px-3 py-2 text-center text-xs font-bold text-[var(--text-main)] uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                <tr className="hover:bg-orange-50/30">
                                    <td className="px-3 py-3 font-medium text-[var(--text-main)]">Amazon Products</td>
                                    <td className="px-3 py-3">
                                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">PROD</span>
                                    </td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">5m ago</td>
                                    <td className="px-3 py-3 font-medium font-['Outfit']">1,247</td>
                                    <td className="px-3 py-3">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                            <CheckCircle size={10} />
                                            OK
                                        </span>
                                    </td>
                                    <td className="px-3 py-3 text-center">
                                        <button className="text-xs text-[var(--primary)] hover:underline font-medium">View</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-orange-50/30">
                                    <td className="px-3 py-3 font-medium text-[var(--text-main)]">eBay Listings</td>
                                    <td className="px-3 py-3">
                                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">PROD</span>
                                    </td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">2h ago</td>
                                    <td className="px-3 py-3 font-medium font-['Outfit']">850</td>
                                    <td className="px-3 py-3">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                                            <AlertTriangle size={10} />
                                            Warn
                                        </span>
                                    </td>
                                    <td className="px-3 py-3 text-center">
                                        <button className="text-xs text-[var(--primary)] hover:underline font-medium">View</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-orange-50/30">
                                    <td className="px-3 py-3 font-medium text-[var(--text-main)]">Walmart Prices</td>
                                    <td className="px-3 py-3">
                                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-700">TEST</span>
                                    </td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">1h ago</td>
                                    <td className="px-3 py-3 font-medium font-['Outfit']">234</td>
                                    <td className="px-3 py-3">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                            <CheckCircle size={10} />
                                            OK
                                        </span>
                                    </td>
                                    <td className="px-3 py-3 text-center">
                                        <button className="text-xs text-[var(--primary)] hover:underline font-medium">View</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recently Executed Jobs */}
                <div className="card">
                    <h3 className="font-bold text-main mb-4">Recently Executed Jobs (Last 10)</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 border-b border-[var(--border)]">
                                <tr>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Job ID</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Scraper</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Result</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Duration</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                <tr className="hover:bg-orange-50/30">
                                    <td className="px-3 py-3 font-mono text-xs text-[var(--primary)]">#job_1234</td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">Amazon Products</td>
                                    <td className="px-3 py-3">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                            <CheckCircle size={10} />
                                            OK
                                        </span>
                                    </td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">3m 12s</td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">5m ago</td>
                                </tr>
                                <tr className="hover:bg-orange-50/30">
                                    <td className="px-3 py-3 font-mono text-xs text-[var(--primary)]">#job_1233</td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">eBay Listings</td>
                                    <td className="px-3 py-3">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                                            <AlertTriangle size={10} />
                                            Warn
                                        </span>
                                    </td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">5m 45s</td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">2h ago</td>
                                </tr>
                                <tr className="hover:bg-orange-50/30">
                                    <td className="px-3 py-3 font-mono text-xs text-[var(--primary)]">#job_1232</td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">Walmart Prices</td>
                                    <td className="px-3 py-3">
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                            <CheckCircle size={10} />
                                            OK
                                        </span>
                                    </td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">45s</td>
                                    <td className="px-3 py-3 text-[var(--text-secondary)]">1h ago</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* System Logs */}
            <div className="card flex flex-col h-[500px]">
                <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
                    <h3 className="font-bold text-main flex items-center gap-2">
                        <Terminal size={18} className="text-[var(--primary)]" />
                        System Logs
                    </h3>
                    <div className="flex gap-2">
                        <button 
                            onClick={jumpToFirstError}
                            className="btn btn-ghost btn-sm gap-1 text-xs"
                        >
                            <AlertTriangle size={14} />
                            Jump to First Error
                        </button>
                        <div className="relative">
                            <select 
                                value={logFilter}
                                onChange={(e) => setLogFilter(e.target.value)}
                                className="text-xs px-3 py-1.5 pr-8 rounded-lg border border-[var(--border)] bg-white hover:bg-slate-50 cursor-pointer appearance-none"
                            >
                                <option>All</option>
                                <option>Errors Only</option>
                                <option>Warnings Only</option>
                                <option>Errors + Warnings</option>
                                <option>Info Only</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                        </div>
                        <button className="btn btn-ghost btn-sm gap-1 text-xs">
                            <Download size={14} />
                            Export
                        </button>
                    </div>
                </div>
                <div ref={logContainerRef} className="flex-1 bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-y-auto leading-relaxed">
                    {filterLogs('INFO') && (
                        <div className="text-slate-500 mb-1">2025-12-02 14:30:15 [INFO] Scraper started</div>
                    )}
                    {filterLogs('INFO') && (
                        <div className="text-slate-500 mb-1">2025-12-02 14:30:16 [INFO] Task 123A started for project default</div>
                    )}
                    {filterLogs('WARN') && (
                        <div className="text-amber-400 log-error mb-1">2025-12-02 14:31:03 [WARN] High memory usage detected (85%)</div>
                    )}
                    {filterLogs('ERROR') && (
                        <div className="text-red-400 mb-1">2025-12-02 14:33:21 [ERROR] Connection timeout</div>
                    )}
                    {filterLogs('INFO') && (
                        <div className="text-slate-500 mb-1">2025-12-02 14:35:00 [INFO] Memory usage normalized</div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Connectivity Tests */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-main">Connectivity Tests</h3>
                        <button className="btn btn-sm btn-primary gap-1 text-xs">
                            <Activity size={14} />
                            Test All Now
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 border-b border-[var(--border)]">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">Target</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">Status</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">Last Checked</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                <tr className="hover:bg-slate-50">
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">Ping google.com</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                                            <CheckCircle size={14} />
                                            12ms
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">1m ago</td>
                                </tr>
                                <tr className="hover:bg-slate-50">
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">Database Access</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                                            <CheckCircle size={14} />
                                            OK
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">1m ago</td>
                                </tr>
                                <tr className="hover:bg-slate-50">
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">S3 Access</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                                            <CheckCircle size={14} />
                                            OK
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">1m ago</td>
                                </tr>
                                <tr className="hover:bg-slate-50">
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">External API</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center gap-1 text-red-600 font-medium">
                                            <XCircle size={14} />
                                            Failed
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-[var(--text-secondary)]">5m ago (Timeout)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Alert Configuration */}
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-main">Alert Configuration</h3>
                        <button className="btn btn-sm btn-outline gap-1 text-xs">
                            <Bell size={14} />
                            Edit Settings
                        </button>
                    </div>
                    <div className="space-y-3">
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <div className="text-sm font-medium text-blue-900 mb-1">Active Alerts</div>
                            <div className="space-y-1 text-xs text-blue-700">
                                <div className="flex items-start gap-2">
                                    <CheckCircle size={12} className="mt-0.5 flex-shrink-0" />
                                    <span>Server offline → ops@company.com</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CheckCircle size={12} className="mt-0.5 flex-shrink-0" />
                                    <span>CPU &gt; 90% → ops@company.com, dev@company.com</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CheckCircle size={12} className="mt-0.5 flex-shrink-0" />
                                    <span>RAM &gt; 85% → ops@company.com</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CheckCircle size={12} className="mt-0.5 flex-shrink-0" />
                                    <span>Storage &gt; 80% → ops@company.com</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                            <div className="text-sm font-medium text-slate-900 mb-1">Notification Frequency</div>
                            <div className="text-xs text-slate-600">Every 15 minutes while issue persists</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, subtitle, color, trend }) => (
    <div className="card p-4">
        <div className="text-xs font-medium text-[var(--text-muted)] uppercase mb-1">{title}</div>
        <div className={`text-2xl font-bold font-['Outfit'] ${color} mb-0.5`}>{value}</div>
        {subtitle && <div className="text-xs text-[var(--text-secondary)]">{subtitle}</div>}
    </div>
);

export default ServerDetail;
