import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter, MoreHorizontal, Play, Pause, ChevronDown, ArrowRight, Square, CheckSquare, Calendar, StopCircle } from 'lucide-react';
import AddScraperForm from '../forms/AddScraperForm';

const MOCK_SCRAPERS = [
    { id: 1, name: 'Amazon Products', env: 'Production', status: 'Success', lastRun: '2024-12-05 14:23:15', lastRunDate: 'Dec 5, 2024 14:23', totalRecords: '1,247', lastRunRecords: '156', records24h: '1,842', sr: '98%', dq: '96%', acc: '94%', owner: 'Data Eng', lastTechDate: 'Dec 4, 2024', next: 'in 55m' },
    { id: 2, name: 'Ebay Listings', env: 'Production', status: 'Warning', lastRun: '2024-12-05 12:15:42', lastRunDate: 'Dec 5, 2024 12:15', totalRecords: '850', lastRunRecords: '89', records24h: '923', sr: '92%', dq: '88%', acc: '90%', owner: 'Data Eng', lastTechDate: 'Dec 3, 2024', next: 'in 2h' },
    { id: 3, name: 'Walmart API', env: 'Testing', status: 'Success', lastRun: '2024-12-05 14:18:30', lastRunDate: 'Dec 5, 2024 14:18', totalRecords: '3,400', lastRunRecords: '412', records24h: '4,156', sr: '100%', dq: '99%', acc: '98%', owner: 'John Doe', lastTechDate: 'Dec 5, 2024', next: 'in 10m' },
    { id: 4, name: 'Court Cases MX', env: 'Production', status: 'Failed', lastRun: '2024-12-05 10:30:00', lastRunDate: 'Dec 5, 2024 10:30', totalRecords: '0', lastRunRecords: '0', records24h: '0', sr: '40%', dq: '-', acc: '-', owner: 'Legal Team', lastTechDate: 'Dec 1, 2024', next: 'Paused' },
    { id: 5, name: 'Twitter Sentiment', env: 'Testing', status: 'Idle', lastRun: '2024-12-04 08:45:12', lastRunDate: 'Dec 4, 2024 08:45', totalRecords: '500', lastRunRecords: '45', records24h: '45', sr: '95%', dq: '92%', acc: '85%', owner: 'AI Team', lastTechDate: 'Nov 28, 2024', next: 'Manual' },
    { id: 6, name: 'My New Scraper', env: 'Testing', status: 'Unknown', lastRun: 'Not yet run', lastRunDate: 'Never', totalRecords: '-', lastRunRecords: '-', records24h: '-', sr: '-', dq: '-', acc: '-', owner: 'Me', lastTechDate: 'Dec 5, 2024', next: '-' },
];

const StatusBadge = ({ status }) => {
    const styles = {
        Success: 'badge-success',
        Warning: 'badge-warning',
        Failed: 'badge-danger',
        Idle: 'badge-neutral',
        Unknown: 'badge-neutral',
    };
    return <span className={`badge ${styles[status] || styles.Unknown}`}>{status}</span>;
};

const EnvBadge = ({ env }) => (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${env === 'Production' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
        {env === 'Production' ? 'PROD' : 'TEST'}
    </span>
);

const ScraperList = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [envFilter, setEnvFilter] = useState('All Environments');
    const [selectedScrapers, setSelectedScrapers] = useState([]);
    const [isAddFormOpen, setIsAddFormOpen] = useState(false);
    const navigate = useNavigate();

    const toggleSelectAll = () => {
        if (selectedScrapers.length === MOCK_SCRAPERS.length) {
            setSelectedScrapers([]);
        } else {
            setSelectedScrapers(MOCK_SCRAPERS.map(s => s.id));
        }
    };

    const toggleSelectScraper = (id, e) => {
        e.stopPropagation();
        if (selectedScrapers.includes(id)) {
            setSelectedScrapers(selectedScrapers.filter(sid => sid !== id));
        } else {
            setSelectedScrapers([...selectedScrapers, id]);
        }
    };

    const handleAction = (action, scraperId, e) => {
        e.stopPropagation();
        console.log(`${action} scraper ${scraperId}`);
        // Handle action logic here
    };

    const handleBulkAction = (action) => {
        console.log(`${action} scrapers:`, selectedScrapers);
        // Handle bulk action logic here
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Scrapers</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Manage and monitor your web scraping operations</p>
            </div>

            {/* Table Card */}
            <div className="card p-0 overflow-hidden flex flex-col h-full">
                {/* Header Section */}
                <div className="p-6 border-b border-[var(--border)]">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                        {/* Title and Description */}
                        <div>
                            <h2 className="text-[1.75rem] font-bold text-[var(--text-main)] mb-1">Scrapers Overview</h2>
                            <p className="text-[var(--text-secondary)]">All your web scraping operations in one place</p>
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

                            {/* Environment Filter */}
                            <div className="relative">
                                <select
                                    value={envFilter}
                                    onChange={(e) => setEnvFilter(e.target.value)}
                                    className="text-sm font-medium px-4 py-2 pr-10 rounded-lg border border-slate-200 bg-white text-[var(--text-main)] cursor-pointer hover:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 appearance-none w-full sm:w-auto"
                                >
                                    <option>All Environments</option>
                                    <option>Production</option>
                                    <option>Testing</option>
                                </select>
                                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                            </div>

                            {/* New Scraper Button */}
                            <button 
                                onClick={() => setIsAddFormOpen(true)}
                                className="btn btn-primary gap-2 shadow-sm"
                            >
                                <Plus size={18} /> New Scraper
                            </button>
                        </div>
                    </div>

                    {/* Bulk Actions Bar */}
                    {selectedScrapers.length > 0 && (
                        <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-center justify-between">
                            <span className="text-sm font-semibold text-[var(--text-main)]">
                                {selectedScrapers.length} scraper{selectedScrapers.length > 1 ? 's' : ''} selected
                            </span>
                            <div className="flex items-center gap-2">
                                <button 
                                    onClick={() => handleBulkAction('run')}
                                    className="btn btn-sm btn-primary gap-1"
                                >
                                    <Play size={14} /> Run
                                </button>
                                <button 
                                    onClick={() => handleBulkAction('stop')}
                                    className="btn btn-sm btn-outline gap-1"
                                >
                                    <StopCircle size={14} /> Stop
                                </button>
                                <button 
                                    onClick={() => handleBulkAction('schedule')}
                                    className="btn btn-sm btn-outline gap-1"
                                >
                                    <Calendar size={14} /> Schedule
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Status Summary */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[var(--primary)]"></div>
                            <span className="text-[var(--text-secondary)]">Total: <span className="font-semibold text-[var(--text-main)]">6</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                            <span className="text-[var(--text-secondary)]">Success: <span className="font-semibold text-[var(--text-main)]">2</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                            <span className="text-[var(--text-secondary)]">Warning: <span className="font-semibold text-[var(--text-main)]">1</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            <span className="text-[var(--text-secondary)]">Failed: <span className="font-semibold text-[var(--text-main)]">1</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                            <span className="text-[var(--text-secondary)]">Idle: <span className="font-semibold text-[var(--text-main)]">2</span></span>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="p-6">
                    <div className="table-container border border-[var(--border)]">
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th className="w-12">
                                        <button
                                            onClick={toggleSelectAll}
                                            className="p-1 hover:bg-orange-50 rounded transition-colors"
                                        >
                                            {selectedScrapers.length === MOCK_SCRAPERS.length ? (
                                                <CheckSquare size={18} className="text-[var(--primary)]" />
                                            ) : (
                                                <Square size={18} className="text-[var(--text-muted)]" />
                                            )}
                                        </button>
                                    </th>
                                    <th>Scraper Name</th>
                                    <th>Env</th>
                                    <th>Status</th>
                                    <th>Last Run</th>
                                    <th>Total Records</th>
                                    <th>Last Run Records</th>
                                    <th>24hr Records</th>
                                    <th>SR (24h)</th>
                                    <th>Data Quality</th>
                                    <th>Accuracy</th>
                                    <th>Last Tech Date</th>
                                    <th>Owner</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_SCRAPERS.map(scraper => (
                                    <tr
                                        key={scraper.id}
                                        className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                    >
                                        <td onClick={(e) => e.stopPropagation()}>
                                            <button
                                                onClick={(e) => toggleSelectScraper(scraper.id, e)}
                                                className="p-1 hover:bg-orange-100 rounded transition-colors"
                                            >
                                                {selectedScrapers.includes(scraper.id) ? (
                                                    <CheckSquare size={18} className="text-[var(--primary)]" />
                                                ) : (
                                                    <Square size={18} className="text-[var(--text-muted)]" />
                                                )}
                                            </button>
                                        </td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)}>
                                            <div className="font-medium text-[var(--text-main)]">{scraper.name}</div>
                                            <div className="text-xs text-[var(--text-muted)]">Next: {scraper.next}</div>
                                        </td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)}><EnvBadge env={scraper.env} /></td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)}><StatusBadge status={scraper.status} /></td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)}>
                                            <div className="text-[var(--text-main)] font-medium text-xs">{scraper.lastRunDate}</div>
                                            <div className="text-[10px] text-[var(--text-muted)]">{scraper.lastRun}</div>
                                        </td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)} className="font-medium font-['Outfit']">{scraper.totalRecords}</td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)} className="font-medium">{scraper.lastRunRecords}</td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)} className="font-medium text-blue-600">{scraper.records24h}</td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)}>
                                            <div className="flex items-center gap-1">
                                                <span className="font-medium">{scraper.sr}</span>
                                            </div>
                                        </td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)}>{scraper.dq}</td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)}>{scraper.acc}</td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)} className="text-[var(--text-secondary)] text-xs">{scraper.lastTechDate}</td>
                                        <td onClick={() => navigate(`/scrapers/${scraper.id}`)} className="text-[var(--text-secondary)]">{scraper.owner}</td>
                                        <td onClick={(e) => e.stopPropagation()}>
                                            <div className="flex items-center gap-1">
                                                <button
                                                    onClick={(e) => handleAction('run', scraper.id, e)}
                                                    className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                                                    title="Run"
                                                >
                                                    <Play size={16} />
                                                </button>
                                                <button
                                                    onClick={(e) => handleAction('stop', scraper.id, e)}
                                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                    title="Stop"
                                                >
                                                    <StopCircle size={16} />
                                                </button>
                                                <button
                                                    onClick={(e) => handleAction('schedule', scraper.id, e)}
                                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                    title="Schedule"
                                                >
                                                    <Calendar size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add Scraper Form Modal */}
            <AddScraperForm isOpen={isAddFormOpen} onClose={() => setIsAddFormOpen(false)} />
        </div>
    );
};

export default ScraperList;
