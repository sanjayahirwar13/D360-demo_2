import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreHorizontal, ArrowRight, Search, ChevronDown } from 'lucide-react';

const MOCK_DATA = [
    { id: 1, name: 'Amazon Products', env: 'Production', status: 'Success', lastRun: '5m ago', records: '1,247', sr: '98%', dq: '96%', acc: '94%', owner: 'Data Eng', next: 'in 55m' },
    { id: 2, name: 'Ebay Listings', env: 'Production', status: 'Warning', lastRun: '2h ago', records: '850', sr: '92%', dq: '88%', acc: '90%', owner: 'Data Eng', next: 'in 2h' },
    { id: 3, name: 'Walmart API', env: 'Testing', status: 'Success', lastRun: '10m ago', records: '3,400', sr: '100%', dq: '99%', acc: '98%', owner: 'John Doe', next: 'in 10m' },
    { id: 4, name: 'Court Cases MX', env: 'Production', status: 'Failed', lastRun: '4h ago', records: '0', sr: '40%', dq: '-', acc: '-', owner: 'Legal Team', next: 'Paused' },
    { id: 5, name: 'Twitter Sentiment', env: 'Testing', status: 'Idle', lastRun: '1d ago', records: '500', sr: '95%', dq: '92%', acc: '85%', owner: 'AI Team', next: 'Manual' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Success: 'badge-success',
        Warning: 'badge-warning',
        Failed: 'badge-danger',
        Idle: 'badge-neutral',
    };
    return <span className={`badge ${styles[status] || 'badge-neutral'}`}>{status}</span>;
};

const EnvBadge = ({ env }) => (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${env === 'Production' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
        {env === 'Production' ? 'PROD' : 'TEST'}
    </span>
);

const ScraperHealthTable = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [serverFilter, setServerFilter] = useState('All Servers');
    const navigate = useNavigate();

    return (
        <div className="card p-0 overflow-hidden flex flex-col h-full">
            {/* Header Section */}
            <div className="p-6 border-b border-[var(--border)]">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                    {/* Title and Description */}
                    <div>
                        <h2 className="text-[1.75rem] font-bold text-[var(--text-main)] mb-1">Scrapers Overview</h2>
                        <p className="text-[var(--text-secondary)]">Manage and monitor your web scraping operations</p>
                    </div>
                    
                    {/* Search and Filters */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        {/* Search Bar */}
                        <div className="relative">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                            <input
                                type="text"
                                placeholder="Search scrapers..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 focus:border-[var(--primary)] w-full sm:w-64"
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="relative">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="text-sm font-medium px-4 py-2 pr-10 rounded-lg border border-slate-200 bg-white text-[var(--text-main)] cursor-pointer hover:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 appearance-none w-full sm:w-auto"
                            >
                                <option>All Status</option>
                                <option>Success</option>
                                <option>Warning</option>
                                <option>Failed</option>
                                <option>Idle</option>
                            </select>
                            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                        </div>

                        {/* Server Filter */}
                        <div className="relative">
                            <select
                                value={serverFilter}
                                onChange={(e) => setServerFilter(e.target.value)}
                                className="text-sm font-medium px-4 py-2 pr-10 rounded-lg border border-slate-200 bg-white text-[var(--text-main)] cursor-pointer hover:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 appearance-none w-full sm:w-auto"
                            >
                                <option>All Servers</option>
                                <option>Server 1</option>
                                <option>Server 2</option>
                                <option>Server 3</option>
                            </select>
                            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Status Summary */}
                <div className="flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--primary)]"></div>
                        <span className="text-[var(--text-secondary)]">Total: <span className="font-semibold text-[var(--text-main)]">28</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="text-[var(--text-secondary)]">Running: <span className="font-semibold text-[var(--text-main)]">0</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                        <span className="text-[var(--text-secondary)]">Pending: <span className="font-semibold text-[var(--text-main)]">0</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                        <span className="text-[var(--text-secondary)]">Stopped: <span className="font-semibold text-[var(--text-main)]">28</span></span>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="p-6">
                <div className="table-container border border-[var(--border)]">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Scraper Name</th>
                                <th>Env</th>
                                <th>Status</th>
                                <th>Last Run</th>
                                <th>Records</th>
                                <th>Success (24h)</th>
                                <th>Data Quality</th>
                                <th>Accuracy</th>
                                <th>Owner</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_DATA.map(row => (
                                <tr
                                    key={row.id}
                                    onClick={() => navigate(`/scrapers/${row.id}`)}
                                    className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                >
                                    <td>
                                        <div className="font-medium text-[var(--text-main)]">{row.name}</div>
                                        <div className="text-xs text-[var(--text-muted)]">Next: {row.next}</div>
                                    </td>
                                    <td><EnvBadge env={row.env} /></td>
                                    <td><StatusBadge status={row.status} /></td>
                                    <td className="text-[var(--text-secondary)]">{row.lastRun}</td>
                                    <td className="font-medium font-['Outfit']">{row.records}</td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            <span className="font-medium">{row.sr}</span>
                                        </div>
                                    </td>
                                    <td>{row.dq}</td>
                                    <td>{row.acc}</td>
                                    <td className="text-[var(--text-secondary)]">{row.owner}</td>
                                    <td className="text-right">
                                        <button className="p-2 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-orange-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                            <ArrowRight size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-4 text-center">
                    <button className="text-sm font-medium text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors">
                        View all scrapers
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ScraperHealthTable;
