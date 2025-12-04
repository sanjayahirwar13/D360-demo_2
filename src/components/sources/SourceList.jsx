import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Globe, Server, ArrowRight, AlertTriangle, Plus, CheckCircle, XCircle, AlertCircle, Clock } from 'lucide-react';
import AddSourceForm from '../forms/AddSourceForm';

const MOCK_SOURCES = [
    { 
        id: 1, 
        source: 'amazon.com/products', 
        scraperName: 'Amazon Products', 
        collection: 'BL_main_products',
        type: 'Website', 
        status: 'Accessible', 
        lastChecked: 'Dec 5, 2025 14:28', 
        avgResp: '450ms', 
        lastHttp: '200', 
        coverage: '92%', 
        runFreq: 'Every 1h',
        change: 'None'
    },
    { 
        id: 2, 
        source: 'walmart.com/api/v1', 
        scraperName: 'Walmart API', 
        collection: 'BL_walmart_api_data',
        type: 'API', 
        status: 'Accessible', 
        lastChecked: 'Dec 5, 2025 14:23', 
        avgResp: '1.3s', 
        lastHttp: '200', 
        coverage: '100%', 
        runFreq: 'Every 6h',
        change: 'None'
    },
    { 
        id: 3, 
        source: 'courtcases.state.mx', 
        scraperName: 'Court Cases MX', 
        collection: 'BL_cases',
        type: 'Website', 
        status: 'Blocked', 
        lastChecked: 'Dec 5, 2025 14:31', 
        avgResp: '-', 
        lastHttp: '403', 
        coverage: '0%', 
        runFreq: 'Every 12h',
        change: 'None'
    },
    { 
        id: 4, 
        source: 'ebay.com/listings', 
        scraperName: 'eBay Listings', 
        collection: 'BL_main_orders_changed',
        type: 'Website', 
        status: 'Structure Changed', 
        lastChecked: 'Dec 5, 2025 13:33', 
        avgResp: '650ms', 
        lastHttp: '200', 
        coverage: '45%', 
        runFreq: 'Every 2h',
        change: 'Structure Changed'
    },
];

const StatusBadge = ({ status }) => {
    const config = {
        'Accessible': { icon: CheckCircle, color: 'success', bgColor: 'bg-emerald-50', textColor: 'text-emerald-700', iconColor: 'text-emerald-600' },
        'Blocked': { icon: XCircle, color: 'danger', bgColor: 'bg-red-50', textColor: 'text-red-700', iconColor: 'text-red-600' },
        'Structure Changed': { icon: AlertTriangle, color: 'warning', bgColor: 'bg-amber-50', textColor: 'text-amber-700', iconColor: 'text-amber-600' },
        'Down': { icon: XCircle, color: 'danger', bgColor: 'bg-red-50', textColor: 'text-red-700', iconColor: 'text-red-600' },
        'Slow': { icon: Clock, color: 'warning', bgColor: 'bg-yellow-50', textColor: 'text-yellow-700', iconColor: 'text-yellow-600' },
    };
    
    const { icon: Icon, bgColor, textColor, iconColor } = config[status] || config['Accessible'];
    
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${bgColor} ${textColor}`}>
            <Icon size={12} className={iconColor} />
            {status}
        </span>
    );
};

const TypeIcon = ({ type }) => {
    return type === 'API' ? 
        <Server size={16} className="text-[var(--text-secondary)]" /> : 
        <Globe size={16} className="text-[var(--text-secondary)]" />;
};

const HTTPStatusIndicator = ({ code }) => {
    const isSuccess = code.startsWith('2');
    const isError = code.startsWith('4') || code.startsWith('5');
    
    return (
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isSuccess ? 'bg-emerald-500' : isError ? 'bg-red-500' : 'bg-amber-500'}`}></div>
            <span className={`font-medium ${isSuccess ? 'text-emerald-700' : isError ? 'text-red-700' : 'text-amber-700'}`}>
                {code}
            </span>
        </div>
    );
};

const ChangeIndicator = ({ change }) => {
    if (change === 'None') {
        return <span className="text-[var(--text-muted)] text-xs">—</span>;
    }
    
    return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-50 text-amber-700 text-xs font-medium">
            <AlertTriangle size={12} />
            {change}
        </span>
    );
};

const SourceList = () => {
    const navigate = useNavigate();
    const [showSourceForm, setShowSourceForm] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [typeFilter, setTypeFilter] = useState('All Types');

    // Filter logic
    const filteredSources = MOCK_SOURCES.filter(source => {
        const matchesSearch = source.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            source.scraperName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            source.collection.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All Status' || source.status === statusFilter;
        const matchesType = typeFilter === 'All Types' || source.type === typeFilter;
        
        return matchesSearch && matchesStatus && matchesType;
    });

    return (
        <>
            <div className="flex flex-col gap-6">
                {/* Header & Stats */}
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-[var(--text-main)]">Sources</h1>
                        <p className="text-sm text-[var(--text-secondary)] mt-1">Monitor website and API source health</p>
                        
                        {/* Quick Stats */}
                        <div className="flex items-center gap-6 mt-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                <span className="text-sm text-[var(--text-secondary)]">
                                    Accessible: <span className="font-semibold text-[var(--text-main)]">2</span>
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                <span className="text-sm text-[var(--text-secondary)]">
                                    Blocked: <span className="font-semibold text-[var(--text-main)]">1</span>
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                <span className="text-sm text-[var(--text-secondary)]">
                                    Issues: <span className="font-semibold text-[var(--text-main)]">1</span>
                                </span>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={() => setShowSourceForm(true)}
                        className="btn btn-primary gap-2 shadow-sm"
                    >
                        <Plus size={16} />
                        Add Source
                    </button>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search by source, scraper, or collection..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] w-full transition-all"
                        />
                    </div>
                    <div className="flex gap-2">
                        <select 
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 cursor-pointer hover:bg-slate-50 transition-all"
                        >
                            <option>All Types</option>
                            <option>Website</option>
                            <option>API</option>
                        </select>
                        <select 
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 cursor-pointer hover:bg-slate-50 transition-all"
                        >
                            <option>All Status</option>
                            <option>Accessible</option>
                            <option>Blocked</option>
                            <option>Structure Changed</option>
                            <option>Down</option>
                            <option>Slow</option>
                        </select>
                    </div>
                </div>

                {/* Enhanced Table */}
                <div className="card p-0 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-[var(--border)]">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Source
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Scraper Name
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Collection
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Type
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Last Checked
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Avg Response
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Last HTTP
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Coverage
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Run Frequency
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Change
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-[var(--border)]">
                                {filteredSources.map(source => (
                                    <tr
                                        key={source.id}
                                        onClick={() => navigate(`/sources/${source.id}`)}
                                        className="cursor-pointer group transition-colors hover:bg-orange-50/30"
                                    >
                                        {/* Source */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <TypeIcon type={source.type} />
                                                <div>
                                                    <div className="font-medium text-[var(--text-main)] text-sm">
                                                        {source.source}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Scraper Name */}
                                        <td className="px-4 py-4">
                                            <span className="text-sm text-[var(--text-main)] font-medium">
                                                {source.scraperName}
                                            </span>
                                        </td>

                                        {/* Collection */}
                                        <td className="px-4 py-4">
                                            <span className="text-sm text-[var(--text-secondary)] font-mono">
                                                {source.collection}
                                            </span>
                                        </td>

                                        {/* Type */}
                                        <td className="px-4 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                                                source.type === 'API' 
                                                    ? 'bg-blue-50 text-blue-700' 
                                                    : 'bg-purple-50 text-purple-700'
                                            }`}>
                                                {source.type}
                                            </span>
                                        </td>

                                        {/* Status */}
                                        <td className="px-4 py-4">
                                            <StatusBadge status={source.status} />
                                        </td>

                                        {/* Last Checked */}
                                        <td className="px-4 py-4">
                                            <span className="text-sm text-[var(--text-secondary)]">
                                                {source.lastChecked}
                                            </span>
                                        </td>

                                        {/* Avg Response */}
                                        <td className="px-4 py-4">
                                            <span className={`text-sm font-medium ${
                                                source.avgResp === '-' 
                                                    ? 'text-[var(--text-muted)]' 
                                                    : parseFloat(source.avgResp) > 1000 
                                                        ? 'text-amber-600' 
                                                        : 'text-[var(--text-main)]'
                                            }`}>
                                                {source.avgResp}
                                            </span>
                                        </td>

                                        {/* Last HTTP */}
                                        <td className="px-4 py-4">
                                            <HTTPStatusIndicator code={source.lastHttp} />
                                        </td>

                                        {/* Coverage */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 max-w-[60px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                    <div 
                                                        className={`h-full transition-all ${
                                                            parseInt(source.coverage) >= 90 
                                                                ? 'bg-emerald-500' 
                                                                : parseInt(source.coverage) >= 50 
                                                                    ? 'bg-amber-500' 
                                                                    : 'bg-red-500'
                                                        }`}
                                                        style={{ width: source.coverage }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium text-[var(--text-main)] min-w-[35px]">
                                                    {source.coverage}
                                                </span>
                                            </div>
                                        </td>

                                        {/* Run Frequency */}
                                        <td className="px-4 py-4">
                                            <span className="text-sm text-[var(--text-secondary)]">
                                                {source.runFreq}
                                            </span>
                                        </td>

                                        {/* Change Identified */}
                                        <td className="px-4 py-4">
                                            <ChangeIndicator change={source.change} />
                                        </td>

                                        {/* Actions */}
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        // Test action
                                                    }}
                                                    className="px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:bg-orange-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                                >
                                                    Test
                                                </button>
                                                <button 
                                                    className="p-2 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-orange-50 rounded-lg transition-all"
                                                    title="View Details"
                                                >
                                                    <ArrowRight size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Empty State */}
                    {filteredSources.length === 0 && (
                        <div className="text-center py-12">
                            <Globe size={48} className="mx-auto text-slate-300 mb-3" />
                            <h3 className="text-sm font-medium text-[var(--text-main)] mb-1">No sources found</h3>
                            <p className="text-sm text-[var(--text-secondary)]">
                                {searchQuery || statusFilter !== 'All Status' || typeFilter !== 'All Types'
                                    ? 'Try adjusting your filters'
                                    : 'Add your first source to get started'}
                            </p>
                        </div>
                    )}
                </div>

                {/* Legend */}
                <div className="card p-4 bg-slate-50">
                    <h3 className="text-xs font-bold text-[var(--text-main)] uppercase tracking-wider mb-3">
                        Status Indicators
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-xs">
                        <div className="flex items-center gap-2">
                            <CheckCircle size={14} className="text-emerald-600" />
                            <div>
                                <div className="font-medium text-[var(--text-main)]">Accessible</div>
                                <div className="text-[var(--text-muted)]">Source reachable</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <XCircle size={14} className="text-red-600" />
                            <div>
                                <div className="font-medium text-[var(--text-main)]">Blocked</div>
                                <div className="text-[var(--text-muted)]">IP blocked/captcha</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <AlertTriangle size={14} className="text-amber-600" />
                            <div>
                                <div className="font-medium text-[var(--text-main)]">Structure Changed</div>
                                <div className="text-[var(--text-muted)]">Selectors broken</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <XCircle size={14} className="text-red-600" />
                            <div>
                                <div className="font-medium text-[var(--text-main)]">Down</div>
                                <div className="text-[var(--text-muted)]">Server error</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={14} className="text-yellow-600" />
                            <div>
                                <div className="font-medium text-[var(--text-main)]">Slow</div>
                                <div className="text-[var(--text-muted)]">Response &gt;2x baseline</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showSourceForm && <AddSourceForm onClose={() => setShowSourceForm(false)} />}
        </>
    );
};

export default SourceList;