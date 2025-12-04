import React, { useState } from 'react';
import { AlertTriangle, TrendingUp, AlertCircle, ArrowRight, Database, Globe, ChevronDown } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

export const TrendCharts = () => {
    const [runsChartType, setRunsChartType] = useState('all'); // 'all', 'failed', 'total'
    const [selectedCollection, setSelectedCollection] = useState('all'); // 'all', 'products', 'users', 'logs'

    // Mock Data for Runs & Success (7 Days)
    const runsData = [
        { date: '25 Nov', total: 120, success: 80, failed: 40 },
        { date: '26 Nov', total: 145, success: 110, failed: 35 },
        { date: '27 Nov', total: 100, success: 70, failed: 30 },
        { date: '28 Nov', total: 160, success: 130, failed: 30 },
        { date: '29 Nov', total: 135, success: 90, failed: 45 },
        { date: '30 Nov', total: 180, success: 150, failed: 30 },
        { date: '01 Dec', total: 155, success: 120, failed: 35 },
    ];

    // Mock Data for Daily Collection Count
    const collectionData = [
        { date: '25 Nov', products: 1240, users: 320, logs: 4560 },
        { date: '26 Nov', products: 1455, users: 425, logs: 5150 },
        { date: '27 Nov', products: 1345, users: 535, logs: 6070 },
        { date: '28 Nov', products: 1870, users: 430, logs: 5465 },
        { date: '29 Nov', products: 1660, users: 545, logs: 7080 },
        { date: '30 Nov', products: 2085, users: 650, logs: 6275 },
        { date: '01 Dec', products: 1975, users: 760, logs: 8090 },
    ];

    // Custom Tooltip for Bar Chart
    const CustomBarTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-800 text-white text-xs py-2 px-3 rounded shadow-lg">
                    <div className="font-bold mb-1">{label}</div>
                    {payload.map((entry, index) => (
                        <div key={index} style={{ color: entry.color }}>
                            {entry.name}: {entry.value}
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    // Custom Tooltip for Line Chart
    const CustomLineTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-800 text-white text-xs py-2 px-3 rounded shadow-lg">
                    <div className="font-bold mb-1">{label}</div>
                    {payload.map((entry, index) => (
                        <div key={index} style={{ color: entry.color }}>
                            {entry.name}: {entry.value.toLocaleString()}
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    // Filter collection data based on selection
    const getFilteredCollectionData = () => {
        if (selectedCollection === 'all') {
            return collectionData;
        }
        return collectionData.map(item => ({
            date: item.date,
            [selectedCollection]: item[selectedCollection]
        }));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Runs & Success Chart */}
            <div className="card flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[var(--text-main)]">Runs & Success (7 Days)</h3>
                    <div className="relative">
                        <select
                            value={runsChartType}
                            onChange={(e) => setRunsChartType(e.target.value)}
                            className="text-sm font-medium px-3 py-1.5 pr-8 rounded-lg border border-slate-200 bg-white text-[var(--text-main)] cursor-pointer hover:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 appearance-none"
                        >
                            <option value="all">All Combined</option>
                            <option value="failed">Failed Runs</option>
                            <option value="total">Total Runs</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                    </div>
                </div>
                <div className="flex-1 min-h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={runsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis 
                                dataKey="date" 
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                axisLine={{ stroke: '#e2e8f0' }}
                            />
                            <YAxis 
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                axisLine={{ stroke: '#e2e8f0' }}
                            />
                            <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(255, 140, 66, 0.1)' }} />
                            {runsChartType === 'all' && (
                                <>
                                    <Bar dataKey="success" stackId="a" fill="#ff8c42" name="Success" radius={[0, 0, 0, 0]} />
                                    <Bar dataKey="failed" stackId="a" fill="#ef4444" name="Failed" radius={[4, 4, 0, 0]} />
                                </>
                            )}
                            {runsChartType === 'failed' && (
                                <Bar dataKey="failed" fill="#ef4444" name="Failed Runs" radius={[4, 4, 0, 0]} />
                            )}
                            {runsChartType === 'total' && (
                                <Bar dataKey="total" fill="#ff8c42" name="Total Runs" radius={[4, 4, 0, 0]} />
                            )}
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Daily Collection Count Chart */}
            <div className="card flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[var(--text-main)]">Daily Collection Count</h3>
                    <div className="relative">
                        <select
                            value={selectedCollection}
                            onChange={(e) => setSelectedCollection(e.target.value)}
                            className="text-sm font-medium px-3 py-1.5 pr-8 rounded-lg border border-slate-200 bg-white text-[var(--text-main)] cursor-pointer hover:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 appearance-none"
                        >
                            <option value="all">All Collections</option>
                            <option value="products">Products</option>
                            <option value="users">Users</option>
                            <option value="logs">Logs</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                    </div>
                </div>
                <div className="flex-1 min-h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={getFilteredCollectionData()} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorProducts" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ff8c42" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#ff8c42" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorLogs" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis 
                                dataKey="date" 
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                axisLine={{ stroke: '#e2e8f0' }}
                            />
                            <YAxis 
                                tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                axisLine={{ stroke: '#e2e8f0' }}
                            />
                            <Tooltip content={<CustomLineTooltip />} />
                            {(selectedCollection === 'all' || selectedCollection === 'products') && (
                                <Area 
                                    type="monotone" 
                                    dataKey="products" 
                                    stroke="#ff8c42" 
                                    fillOpacity={1} 
                                    fill="url(#colorProducts)" 
                                    strokeWidth={2}
                                    name="Products"
                                />
                            )}
                            {(selectedCollection === 'all' || selectedCollection === 'users') && (
                                <Area 
                                    type="monotone" 
                                    dataKey="users" 
                                    stroke="#8b5cf6" 
                                    fillOpacity={1} 
                                    fill="url(#colorUsers)" 
                                    strokeWidth={2}
                                    name="Users"
                                />
                            )}
                            {(selectedCollection === 'all' || selectedCollection === 'logs') && (
                                <Area 
                                    type="monotone" 
                                    dataKey="logs" 
                                    stroke="#10b981" 
                                    fillOpacity={1} 
                                    fill="url(#colorLogs)" 
                                    strokeWidth={2}
                                    name="Logs"
                                />
                            )}
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                {selectedCollection === 'all' && (
                    <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-slate-200">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[var(--primary)]"></div>
                            <span className="text-sm text-[var(--text-secondary)]">Products</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-violet-500"></div>
                            <span className="text-sm text-[var(--text-secondary)]">Users</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                            <span className="text-sm text-[var(--text-secondary)]">Logs</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export const IncidentsPanel = () => {
    return (
        <div className="card border-l-4 border-l-[var(--danger)]">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <AlertTriangle className="text-[var(--danger)]" size={20} />
                    <h3 className="font-bold text-[var(--text-main)]">Active Incidents</h3>
                </div>
                <span className="badge badge-danger">3 Critical</span>
            </div>
            <div className="space-y-3">
                <IncidentItem
                    title="Repeated Failure"
                    desc="Court Cases MX · No data 4h"
                    time="2h ago"
                    severity="Critical"
                />
                <IncidentItem
                    title="Volume Anomaly"
                    desc="db_main.orders · -70% drop"
                    time="30m ago"
                    severity="Warning"
                />
                <IncidentItem
                    title="Scraper Timeout"
                    desc="Amazon Products · Exceeded 5m"
                    time="1h ago"
                    severity="Critical"
                />
            </div>
        </div>
    );
};

export const RiskPanel = () => {
    return (
        <>
            <div className="card">
                <h3 className="font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
                    <Database size={18} className="text-[var(--text-muted)]" /> Destinations at Risk
                </h3>
                <div className="space-y-3">
                    <RiskItem name="db_main.products" issue="Duplicates 12%" />
                    <RiskItem name="s3://archive/cases" issue="Stale 5d" />
                    <RiskItem name="db_analytics.events" issue="Schema Drift" />
                </div>
            </div>
            <div className="card">
                <h3 className="font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
                    <Globe size={18} className="text-[var(--text-muted)]" /> Sources at Risk
                </h3>
                <div className="space-y-3">
                    <RiskItem name="amazon.com" issue="Blocked (403)" />
                    <RiskItem name="walmart.com" issue="Structure Change" />
                    <RiskItem name="ebay.com" issue="Rate Limited" />
                </div>
            </div>
        </>
    );
};

const IncidentItem = ({ title, desc, time, severity }) => (
    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
        <div className="flex-1 min-w-0">
            <div className="font-medium text-[var(--text-main)] truncate">{title}</div>
            <div className="text-xs text-[var(--text-secondary)] truncate">{desc}</div>
        </div>
        <div className="text-right ml-3 flex-shrink-0">
            <div className={`text-xs font-bold ${severity === 'Critical' ? 'text-[var(--danger)]' : 'text-[var(--warning)]'}`}>{severity}</div>
            <div className="text-[10px] text-[var(--text-muted)]">{time}</div>
        </div>
    </div>
);

const RiskItem = ({ name, issue }) => (
    <div className="flex items-center justify-between p-2 hover:bg-slate-50 rounded transition-colors">
        <span className="text-sm font-medium text-[var(--text-main)] truncate flex-1">{name}</span>
        <span className="text-xs font-bold text-[var(--text-secondary)] ml-2 flex-shrink-0">{issue}</span>
    </div>
);

const MoreHorizontal = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-muted)]"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
);
