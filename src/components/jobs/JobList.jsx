import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Play, Clock, AlertTriangle, CheckCircle, ArrowRight, TrendingUp, Server, Layers, ArrowUpDown } from 'lucide-react';

const MOCK_JOBS = [
    // Failed runs
    { id: 'job_20251205_143015', scraper: 'Amazon Products', env: 'Production', collection: 'BL_main_products', status: 'Failed', started: 'Dec 5, 2025 14:30', duration: '45s', records: '0', errors: '12', server: 'scrapyd-prod-1' },
    { id: 'job_20251205_120000', scraper: 'Court Cases MX', env: 'Production', collection: 'BL_cases', status: 'Failed', started: 'Dec 5, 2025 12:00', duration: '1m 05s', records: '0', errors: '15', server: 'ssh-vm-eu1' },
    { id: 'job_20251205_093000', scraper: 'Twitter Sentiment', env: 'Production', collection: 'BL_social_sentiment', status: 'Failed', started: 'Dec 5, 2025 09:30', duration: '2m 10s', records: '0', errors: '8', server: 'scrapyd-prod-2' },
    { id: 'job_20251204_220000', scraper: 'Ebay Listings', env: 'Production', collection: 'BL_main_orders_changed', status: 'Failed', started: 'Dec 4, 2025 22:00', duration: '1m 30s', records: '0', errors: '20', server: 'scrapyd-prod-1' },
    { id: 'job_20251204_180000', scraper: 'Court Cases MX', env: 'Production', collection: 'BL_cases', status: 'Failed', started: 'Dec 4, 2025 18:00', duration: '55s', records: '0', errors: '18', server: 'ssh-vm-eu1' },
    
    // Warning runs
    { id: 'job_20251205_142510', scraper: 'Ebay Listings', env: 'Production', collection: 'BL_main_orders_changed', status: 'Warning', started: 'Dec 5, 2025 14:25', duration: '5m 45s', records: '850', errors: '2', server: 'scrapyd-prod-1' },
    { id: 'job_20251205_110000', scraper: 'Walmart API', env: 'Production', collection: 'BL_walmart_api_data', status: 'Warning', started: 'Dec 5, 2025 11:00', duration: '1m 20s', records: '450', errors: '3', server: 'scrapyd-prod-2' },
    { id: 'job_20251205_083000', scraper: 'Target Products', env: 'Production', collection: 'BL_target_products', status: 'Warning', started: 'Dec 5, 2025 08:30', duration: '4m 15s', records: '1,200', errors: '5', server: 'scrapyd-prod-1' },
    { id: 'job_20251204_210000', scraper: 'Amazon Products', env: 'Production', collection: 'BL_main_products', status: 'Warning', started: 'Dec 4, 2025 21:00', duration: '3m 50s', records: '1,100', errors: '1', server: 'scrapyd-prod-1' },
    
    // Running runs
    { id: 'job_20251205_144500', scraper: 'Twitter Sentiment', env: 'Testing', collection: 'BL_social_sentiment', status: 'Running', started: 'Dec 5, 2025 14:45', duration: '-', records: '120...', errors: '0', server: 'scrapyd-test-1' },
    { id: 'job_20251205_144200', scraper: 'Target Products', env: 'Production', collection: 'BL_target_products', status: 'Running', started: 'Dec 5, 2025 14:42', duration: '-', records: '850...', errors: '0', server: 'scrapyd-prod-1' },
    
    // Success runs
    { id: 'job_20251205_140000', scraper: 'Amazon Products', env: 'Production', collection: 'BL_main_products', status: 'Success', started: 'Dec 5, 2025 14:00', duration: '3m 12s', records: '1,247', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251205_133000', scraper: 'Walmart API', env: 'Testing', collection: 'BL_walmart_api_data', status: 'Success', started: 'Dec 5, 2025 13:30', duration: '45s', records: '500', errors: '0', server: 'scrapyd-test-1' },
    { id: 'job_20251205_130000', scraper: 'Ebay Listings', env: 'Production', collection: 'BL_main_orders_changed', status: 'Success', started: 'Dec 5, 2025 13:00', duration: '4m 30s', records: '980', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251205_120000', scraper: 'Target Products', env: 'Production', collection: 'BL_target_products', status: 'Success', started: 'Dec 5, 2025 12:00', duration: '2m 45s', records: '1,500', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251205_113000', scraper: 'Twitter Sentiment', env: 'Production', collection: 'BL_social_sentiment', status: 'Success', started: 'Dec 5, 2025 11:30', duration: '1m 55s', records: '750', errors: '0', server: 'scrapyd-prod-2' },
    { id: 'job_20251205_100000', scraper: 'Amazon Products', env: 'Production', collection: 'BL_main_products', status: 'Success', started: 'Dec 5, 2025 10:00', duration: '3m 20s', records: '1,300', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251205_093000', scraper: 'Walmart API', env: 'Production', collection: 'BL_walmart_api_data', status: 'Success', started: 'Dec 5, 2025 09:30', duration: '50s', records: '520', errors: '0', server: 'scrapyd-prod-2' },
    { id: 'job_20251205_080000', scraper: 'Ebay Listings', env: 'Production', collection: 'BL_main_orders_changed', status: 'Success', started: 'Dec 5, 2025 08:00', duration: '4m 10s', records: '920', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251205_070000', scraper: 'Court Cases MX', env: 'Production', collection: 'BL_cases', status: 'Success', started: 'Dec 5, 2025 07:00', duration: '6m 30s', records: '650', errors: '0', server: 'ssh-vm-eu1' },
    { id: 'job_20251205_060000', scraper: 'Target Products', env: 'Production', collection: 'BL_target_products', status: 'Success', started: 'Dec 5, 2025 06:00', duration: '2m 55s', records: '1,450', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251204_230000', scraper: 'Amazon Products', env: 'Production', collection: 'BL_main_products', status: 'Success', started: 'Dec 4, 2025 23:00', duration: '3m 05s', records: '1,280', errors: '0', server: 'scrapyd-prod-1' },
    { id: 'job_20251204_200000', scraper: 'Twitter Sentiment', env: 'Production', collection: 'BL_social_sentiment', status: 'Success', started: 'Dec 4, 2025 20:00', duration: '2m 10s', records: '800', errors: '0', server: 'scrapyd-prod-2' },
];

// Sort jobs by priority: Failed > Warning > Running > Success, then by started time
const getStatusPriority = (status) => {
    const priorities = {
        'Failed': 4,
        'Warning': 3,
        'Running': 2,
        'Success': 1,
        'Pending': 1,
        'Cancelled': 1,
    };
    return priorities[status] || 0;
};

const sortJobs = (jobs) => {
    return [...jobs].sort((a, b) => {
        // First sort by status priority (descending)
        const priorityDiff = getStatusPriority(b.status) - getStatusPriority(a.status);
        if (priorityDiff !== 0) return priorityDiff;
        
        // Within same status, sort by started time (newest first)
        // For simplicity, using the order they appear in the array
        return 0;
    });
};

const StatusBadge = ({ status }) => {
    const styles = {
        Success: 'badge-success',
        Warning: 'badge-warning',
        Failed: 'badge-danger',
        Running: 'badge-info',
        Pending: 'badge-neutral',
        Cancelled: 'badge-neutral',
    };
    return <span className={`badge ${styles[status]}`}>{status}</span>;
};

const JobList = () => {
    const navigate = useNavigate();
    const [viewMode, setViewMode] = useState('all'); // 'all', 'by-scraper', 'by-server'
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [selectedEnv, setSelectedEnv] = useState('all');
    const [selectedScraper, setSelectedScraper] = useState('all');
    const [selectedServer, setSelectedServer] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortColumn, setSortColumn] = useState(null);
    const [sortDirection, setSortDirection] = useState('asc');

    // Get analytics data
    const getScraperStats = () => {
        const stats = {};
        MOCK_JOBS.forEach(job => {
            if (!stats[job.scraper]) {
                stats[job.scraper] = { total: 0, failed: 0, success: 0, warning: 0, totalDuration: 0, count: 0 };
            }
            stats[job.scraper].total++;
            if (job.status === 'Failed') stats[job.scraper].failed++;
            if (job.status === 'Success') stats[job.scraper].success++;
            if (job.status === 'Warning') stats[job.scraper].warning++;
            
            if (job.duration && job.duration !== '-') {
                const minutes = parseDuration(job.duration);
                stats[job.scraper].totalDuration += minutes;
                stats[job.scraper].count++;
            }
        });
        
        return Object.entries(stats).map(([scraper, data]) => ({
            scraper,
            total: data.total,
            failed: data.failed,
            success: data.success,
            warning: data.warning,
            successRate: ((data.success / data.total) * 100).toFixed(1),
            avgDuration: data.count > 0 ? formatDuration(data.totalDuration / data.count) : '-'
        }));
    };

    const getServerStats = () => {
        const stats = {};
        MOCK_JOBS.forEach(job => {
            if (!stats[job.server]) {
                stats[job.server] = { total: 0, failed: 0, success: 0, warning: 0, totalDuration: 0, count: 0 };
            }
            stats[job.server].total++;
            if (job.status === 'Failed') stats[job.server].failed++;
            if (job.status === 'Success') stats[job.server].success++;
            if (job.status === 'Warning') stats[job.server].warning++;
            
            if (job.duration && job.duration !== '-') {
                const minutes = parseDuration(job.duration);
                stats[job.server].totalDuration += minutes;
                stats[job.server].count++;
            }
        });
        
        return Object.entries(stats).map(([server, data]) => ({
            server,
            total: data.total,
            failed: data.failed,
            success: data.success,
            warning: data.warning,
            successRate: ((data.success / data.total) * 100).toFixed(1),
            avgDuration: data.count > 0 ? formatDuration(data.totalDuration / data.count) : '-'
        }));
    };

    const parseDuration = (duration) => {
        const parts = duration.split(' ');
        let totalMinutes = 0;
        parts.forEach(part => {
            if (part.includes('m')) {
                totalMinutes += parseInt(part);
            } else if (part.includes('s')) {
                totalMinutes += parseInt(part) / 60;
            }
        });
        return totalMinutes;
    };

    const formatDuration = (minutes) => {
        const mins = Math.floor(minutes);
        const secs = Math.round((minutes - mins) * 60);
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    // Filter and sort jobs
    let filteredJobs = MOCK_JOBS.filter(job => {
        if (selectedStatus !== 'all' && job.status !== selectedStatus) return false;
        if (selectedEnv !== 'all' && job.env !== selectedEnv) return false;
        if (selectedScraper !== 'all' && job.scraper !== selectedScraper) return false;
        if (selectedServer !== 'all' && job.server !== selectedServer) return false;
        if (searchQuery && !job.id.toLowerCase().includes(searchQuery.toLowerCase()) && 
            !job.scraper.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !job.server.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    // Apply sorting
    if (sortColumn) {
        filteredJobs = [...filteredJobs].sort((a, b) => {
            let aVal = a[sortColumn];
            let bVal = b[sortColumn];
            
            if (sortColumn === 'records' || sortColumn === 'errors') {
                aVal = parseInt(aVal.replace(/,/g, '')) || 0;
                bVal = parseInt(bVal.replace(/,/g, '')) || 0;
            }
            
            if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
            if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    } else {
        // Default sorting by priority
        filteredJobs = sortJobs(filteredJobs);
    }

    const handleSort = (column) => {
        if (sortColumn === column) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortColumn(column);
            setSortDirection('asc');
        }
    };

    const uniqueScrapers = [...new Set(MOCK_JOBS.map(j => j.scraper))].sort();
    const uniqueServers = [...new Set(MOCK_JOBS.map(j => j.server))].sort();

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Jobs</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Execution history across all scrapers and servers</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Total Runs (24h)" value={MOCK_JOBS.length.toString()} icon={Play} color="text-[var(--text-secondary)]" />
                <MetricCard 
                    title="Success Rate" 
                    value={`${((MOCK_JOBS.filter(j => j.status === 'Success').length / MOCK_JOBS.length) * 100).toFixed(1)}%`} 
                    icon={CheckCircle} 
                    color="text-[var(--success)]" 
                />
                <MetricCard 
                    title="Failed Runs" 
                    value={MOCK_JOBS.filter(j => j.status === 'Failed').length.toString()} 
                    icon={AlertTriangle} 
                    color="text-[var(--danger)]" 
                />
                <MetricCard title="Avg Duration" value="3m 15s" icon={Clock} color="text-[var(--text-secondary)]" />
            </div>

            {/* View Mode Tabs */}
            <div className="flex gap-2 border-b border-[var(--border)]">
                <button
                    onClick={() => setViewMode('all')}
                    className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${
                        viewMode === 'all'
                            ? 'text-[var(--primary)] border-b-2 border-[var(--primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <Layers size={16} />
                        All Jobs
                    </div>
                </button>
                <button
                    onClick={() => setViewMode('by-scraper')}
                    className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${
                        viewMode === 'by-scraper'
                            ? 'text-[var(--primary)] border-b-2 border-[var(--primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <TrendingUp size={16} />
                        By Scraper
                    </div>
                </button>
                <button
                    onClick={() => setViewMode('by-server')}
                    className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${
                        viewMode === 'by-server'
                            ? 'text-[var(--primary)] border-b-2 border-[var(--primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <Server size={16} />
                        By Server
                    </div>
                </button>
            </div>

            {viewMode === 'all' && (
                <>
                    {/* Search & Filters */}
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                            <input
                                type="text"
                                placeholder="Search by scraper, run ID, or server..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                            />
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            <select 
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                                className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            >
                                <option value="all">All Status</option>
                                <option value="Success">Success</option>
                                <option value="Failed">Failed</option>
                                <option value="Warning">Warning</option>
                                <option value="Running">Running</option>
                            </select>
                            <select 
                                value={selectedEnv}
                                onChange={(e) => setSelectedEnv(e.target.value)}
                                className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            >
                                <option value="all">All Environments</option>
                                <option value="Production">Production</option>
                                <option value="Testing">Testing</option>
                            </select>
                            <select 
                                value={selectedScraper}
                                onChange={(e) => setSelectedScraper(e.target.value)}
                                className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            >
                                <option value="all">All Scrapers</option>
                                {uniqueScrapers.map(scraper => (
                                    <option key={scraper} value={scraper}>{scraper}</option>
                                ))}
                            </select>
                            <select 
                                value={selectedServer}
                                onChange={(e) => setSelectedServer(e.target.value)}
                                className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            >
                                <option value="all">All Servers</option>
                                {uniqueServers.map(server => (
                                    <option key={server} value={server}>{server}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="card p-0 overflow-hidden">
                        <div className="table-container">
                            <table className="w-full">
                                <thead>
                                    <tr>
                                        <th>Run ID</th>
                                        <th onClick={() => handleSort('scraper')} className="cursor-pointer hover:bg-slate-50">
                                            <div className="flex items-center gap-1">
                                                Scraper
                                                <ArrowUpDown size={14} className="text-[var(--text-muted)]" />
                                            </div>
                                        </th>
                                        <th style={{ width: '150px' }}>Collection</th>
                                        <th onClick={() => handleSort('status')} className="cursor-pointer hover:bg-slate-50">
                                            <div className="flex items-center gap-1">
                                                Status
                                                <ArrowUpDown size={14} className="text-[var(--text-muted)]" />
                                            </div>
                                        </th>
                                        <th onClick={() => handleSort('started')} className="cursor-pointer hover:bg-slate-50">
                                            <div className="flex items-center gap-1">
                                                Started
                                                <ArrowUpDown size={14} className="text-[var(--text-muted)]" />
                                            </div>
                                        </th>
                                        <th onClick={() => handleSort('duration')} className="cursor-pointer hover:bg-slate-50">
                                            <div className="flex items-center gap-1">
                                                Duration
                                                <ArrowUpDown size={14} className="text-[var(--text-muted)]" />
                                            </div>
                                        </th>
                                        <th onClick={() => handleSort('records')} className="cursor-pointer hover:bg-slate-50">
                                            <div className="flex items-center gap-1">
                                                Records
                                                <ArrowUpDown size={14} className="text-[var(--text-muted)]" />
                                            </div>
                                        </th>
                                        <th onClick={() => handleSort('errors')} className="cursor-pointer hover:bg-slate-50">
                                            <div className="flex items-center gap-1">
                                                Errors
                                                <ArrowUpDown size={14} className="text-[var(--text-muted)]" />
                                            </div>
                                        </th>
                                        <th onClick={() => handleSort('server')} className="cursor-pointer hover:bg-slate-50">
                                            <div className="flex items-center gap-1">
                                                Server
                                                <ArrowUpDown size={14} className="text-[var(--text-muted)]" />
                                            </div>
                                        </th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredJobs.map(job => (
                                        <tr
                                            key={job.id}
                                            onClick={() => navigate(`/jobs/${job.id}`)}
                                            className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                        >
                                            <td className="font-mono text-xs text-[var(--text-secondary)]">{job.id}</td>
                                            <td>
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-[var(--text-main)]">{job.scraper}</span>
                                                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded w-fit uppercase mt-1 ${job.env === 'Production' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                                                        {job.env === 'Production' ? 'PROD' : 'TEST'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="font-mono text-xs text-[var(--text-secondary)]">{job.collection}</td>
                                            <td><StatusBadge status={job.status} /></td>
                                            <td className="text-[var(--text-secondary)] text-xs">{job.started}</td>
                                            <td className="text-[var(--text-secondary)]">{job.duration}</td>
                                            <td className="font-medium font-['Outfit']">{job.records}</td>
                                            <td>
                                                {job.errors !== '0' ? (
                                                    <span className="text-[var(--danger)] font-medium">{job.errors}</span>
                                                ) : (
                                                    <span className="text-[var(--text-muted)]">-</span>
                                                )}
                                            </td>
                                            <td className="text-[var(--text-secondary)] text-xs">{job.server}</td>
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
                    </div>
                </>
            )}

            {viewMode === 'by-scraper' && (
                <div className="card p-0 overflow-hidden">
                    <div className="table-container">
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th>Scraper Name</th>
                                    <th>Total Runs</th>
                                    <th>Success</th>
                                    <th>Failed</th>
                                    <th>Warning</th>
                                    <th>Success Rate</th>
                                    <th>Avg Duration</th>
                                </tr>
                            </thead>
                            <tbody>
                                {getScraperStats().map(stat => (
                                    <tr key={stat.scraper} className="hover:bg-orange-50/30">
                                        <td className="font-medium text-[var(--text-main)]">{stat.scraper}</td>
                                        <td className="font-['Outfit'] font-semibold">{stat.total}</td>
                                        <td>
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                                {stat.success}
                                            </span>
                                        </td>
                                        <td>
                                            {stat.failed > 0 ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
                                                    {stat.failed}
                                                </span>
                                            ) : (
                                                <span className="text-[var(--text-muted)]">-</span>
                                            )}
                                        </td>
                                        <td>
                                            {stat.warning > 0 ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                                                    {stat.warning}
                                                </span>
                                            ) : (
                                                <span className="text-[var(--text-muted)]">-</span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden max-w-[100px]">
                                                    <div 
                                                        className={`h-full ${parseFloat(stat.successRate) >= 80 ? 'bg-emerald-500' : parseFloat(stat.successRate) >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                                                        style={{ width: `${stat.successRate}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium text-[var(--text-main)] min-w-[45px]">{stat.successRate}%</span>
                                            </div>
                                        </td>
                                        <td className="text-[var(--text-secondary)]">{stat.avgDuration}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {viewMode === 'by-server' && (
                <div className="card p-0 overflow-hidden">
                    <div className="table-container">
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th>Server Name</th>
                                    <th>Total Runs</th>
                                    <th>Success</th>
                                    <th>Failed</th>
                                    <th>Warning</th>
                                    <th>Success Rate</th>
                                    <th>Avg Duration</th>
                                </tr>
                            </thead>
                            <tbody>
                                {getServerStats().map(stat => (
                                    <tr key={stat.server} className="hover:bg-orange-50/30">
                                        <td className="font-medium text-[var(--text-main)] font-mono text-sm">{stat.server}</td>
                                        <td className="font-['Outfit'] font-semibold">{stat.total}</td>
                                        <td>
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                                {stat.success}
                                            </span>
                                        </td>
                                        <td>
                                            {stat.failed > 0 ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
                                                    {stat.failed}
                                                </span>
                                            ) : (
                                                <span className="text-[var(--text-muted)]">-</span>
                                            )}
                                        </td>
                                        <td>
                                            {stat.warning > 0 ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                                                    {stat.warning}
                                                </span>
                                            ) : (
                                                <span className="text-[var(--text-muted)]">-</span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden max-w-[100px]">
                                                    <div 
                                                        className={`h-full ${parseFloat(stat.successRate) >= 80 ? 'bg-emerald-500' : parseFloat(stat.successRate) >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                                                        style={{ width: `${stat.successRate}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium text-[var(--text-main)] min-w-[45px]">{stat.successRate}%</span>
                                            </div>
                                        </td>
                                        <td className="text-[var(--text-secondary)]">{stat.avgDuration}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

const MetricCard = ({ title, value, icon: Icon, color }) => (
    <div className="card flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full bg-[var(--primary-light)] flex items-center justify-center ${color}`}>
            <Icon size={24} />
        </div>
        <div>
            <div className="text-xs font-medium text-[var(--text-muted)] uppercase">{title}</div>
            <div className="text-2xl font-bold text-[var(--text-main)] font-['Outfit']">{value}</div>
        </div>
    </div>
);

export default JobList;
