import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const MOCK_DESTINATIONS = [
    { 
        id: 1, 
        collection: 'BL.main_products', 
        scraperName: 'Amazon Products', 
        source: 'amazon.com/products',
        lastInsert: { time: 'Dec 5, 2024 14:23', fullTime: '2024-12-05 14:23:15', records: 1247, completeness: '96%', accuracy: '94%', duplicates: '2.4%', status: 'Success' },
        overall: { totalRecords: '120k', completeness: '97%', accuracy: '95%', duplicates: '2.1%', status: 'Healthy' }
    },
    { 
        id: 2, 
        collection: 'BL.main_orders', 
        scraperName: 'Ebay Listings', 
        source: 'ebay.com/listings',
        lastInsert: { time: 'Dec 5, 2024 12:15', fullTime: '2024-12-05 12:15:42', records: 850, completeness: '88%', accuracy: '90%', duplicates: '5%', status: 'Warning' },
        overall: { totalRecords: '45k', completeness: '92%', accuracy: '93%', duplicates: '3.5%', status: 'Healthy' }
    },
    { 
        id: 3, 
        collection: 'BL.court_cases', 
        scraperName: 'Court Cases MX', 
        source: 'tribunales.gob.mx',
        lastInsert: { time: 'Dec 5, 2024 10:30', fullTime: '2024-12-05 10:30:00', records: 0, completeness: '-', accuracy: '-', duplicates: '-', status: 'Failed' },
        overall: { totalRecords: '1.2M', completeness: '85%', accuracy: '88%', duplicates: '12%', status: 'Warning' }
    },
    { 
        id: 4, 
        collection: 'BL.analytics_stats', 
        scraperName: 'Walmart API', 
        source: 'walmart.com/api',
        lastInsert: { time: 'Dec 5, 2024 14:18', fullTime: '2024-12-05 14:18:30', records: 3400, completeness: '99%', accuracy: '98%', duplicates: '0%', status: 'Success' },
        overall: { totalRecords: '10k', completeness: '100%', accuracy: '98%', duplicates: '0%', status: 'Healthy' }
    },
];

const StatusBadge = ({ status }) => {
    const config = {
        'Success': { icon: '✅', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
        'Warning': { icon: '⚠️', color: 'bg-amber-50 text-amber-700 border-amber-200' },
        'Failed': { icon: '❌', color: 'bg-red-50 text-red-700 border-red-200' },
        'Healthy': { icon: '✅', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    };

    const { icon, color } = config[status] || config['Healthy'];

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${color}`}>
            <span>{icon}</span>
            {status.toUpperCase()}
        </span>
    );
};

const DestinationDataflow = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const filteredDestinations = MOCK_DESTINATIONS.filter(dest => 
        dest.scraperName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.source.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-6">
            {/* Table Card */}
            <div className="card p-0 overflow-hidden flex flex-col h-full">
                {/* Header Section */}
                <div className="p-6 border-b border-[var(--border)]">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                        {/* Title and Description */}
                        <div>
                            <h2 className="text-[1.75rem] font-bold text-[var(--text-main)] mb-1">Destination Dataflow</h2>
                            <p className="text-[var(--text-secondary)]">Monitor scraper destinations and validate data quality</p>
                        </div>
                        
                        {/* Search Bar */}
                        <div className="relative">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                            <input
                                type="text"
                                placeholder="Search by scraper, collection, or source..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 focus:border-[var(--primary)] w-full sm:w-96"
                            />
                        </div>
                    </div>

                    {/* Status Summary */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-[var(--primary)]"></div>
                            <span className="text-[var(--text-secondary)]">Total Flows: <span className="font-semibold text-[var(--text-main)]">4</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                            <span className="text-[var(--text-secondary)]">Healthy: <span className="font-semibold text-[var(--text-main)]">3</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                            <span className="text-[var(--text-secondary)]">Warning: <span className="font-semibold text-[var(--text-main)]">1</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            <span className="text-[var(--text-secondary)]">Failed: <span className="font-semibold text-[var(--text-main)]">0</span></span>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="p-6">
                    <div className="table-container border border-[var(--border)]">
                        <table className="w-full">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider bg-slate-50 border-b-2 border-[var(--border)]">Collection</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider bg-slate-50 border-b-2 border-[var(--border)]">Scraper</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider bg-slate-50 border-b-2 border-[var(--border)]">Source</th>
                                    <th colSpan="6" className="px-6 py-3 text-center text-xs font-bold text-[var(--text-main)] uppercase tracking-wider bg-gradient-to-r from-emerald-50 to-emerald-100 border-b-2 border-[var(--border)] border-l-2 border-emerald-200">Last Insert</th>
                                    <th colSpan="5" className="px-6 py-3 text-center text-xs font-bold text-[var(--text-main)] uppercase tracking-wider bg-gradient-to-r from-blue-50 to-blue-100 border-b-2 border-[var(--border)] border-l-2 border-blue-200">Overall Collection</th>
                                </tr>
                                <tr className="bg-slate-50">
                                    <th className="px-6 py-2 border-b border-[var(--border)]"></th>
                                    <th className="px-6 py-2 border-b border-[var(--border)]"></th>
                                    <th className="px-6 py-2 border-b border-[var(--border)]"></th>
                                    {/* Last Insert Sub-headers */}
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-emerald-50/50 border-l-2 border-emerald-200">Time</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-emerald-50/50">Records</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-emerald-50/50">Complete</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-emerald-50/50">Accurate</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-emerald-50/50">Dupes</th>
                                    <th className="px-4 py-2 text-center text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-emerald-50/50">Action</th>
                                    {/* Overall Sub-headers */}
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-blue-50/50 border-l-2 border-blue-200">Total</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-blue-50/50">Complete</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-blue-50/50">Accurate</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-blue-50/50">Dupes</th>
                                    <th className="px-4 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase border-b border-[var(--border)] bg-blue-50/50">Status</th>
                                    <th className="px-6 py-2 border-b border-[var(--border)]"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {filteredDestinations.map((dest) => (
                                    <tr key={dest.id} className="hover:bg-orange-50/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-mono text-sm font-bold text-[var(--text-main)]">{dest.collection}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-[var(--text-main)]">{dest.scraperName}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-[var(--text-secondary)]">{dest.source}</div>
                                        </td>
                                        {/* Last Insert Data */}
                                        <td className="px-4 py-4 bg-emerald-50/30 border-l-2 border-emerald-200">
                                            <div className="text-[var(--text-main)] font-medium text-xs">{dest.lastInsert.time}</div>
                                            <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{dest.lastInsert.fullTime}</div>
                                        </td>
                                        <td className="px-4 py-4 bg-emerald-50/30">
                                            <div className="font-bold font-['Outfit'] text-[var(--text-main)]">{dest.lastInsert.records.toLocaleString()}</div>
                                        </td>
                                        <td className="px-6 py-4 bg-emerald-50/30">
                                            <div className="flex items-center gap-1">
                                                <span>{dest.lastInsert.completeness}</span>
                                                {dest.lastInsert.completeness !== '-' && parseInt(dest.lastInsert.completeness) >= 95 && (
                                                    <CheckCircle size={14} className="text-emerald-600" />
                                                )}
                                                {dest.lastInsert.completeness !== '-' && parseInt(dest.lastInsert.completeness) < 95 && parseInt(dest.lastInsert.completeness) >= 85 && (
                                                    <AlertTriangle size={14} className="text-amber-600" />
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 bg-emerald-50/30">
                                            <div className="flex items-center gap-1">
                                                <span>{dest.lastInsert.accuracy}</span>
                                                {dest.lastInsert.accuracy !== '-' && parseInt(dest.lastInsert.accuracy) >= 95 && (
                                                    <CheckCircle size={14} className="text-emerald-600" />
                                                )}
                                                {dest.lastInsert.accuracy !== '-' && parseInt(dest.lastInsert.accuracy) < 95 && parseInt(dest.lastInsert.accuracy) >= 85 && (
                                                    <AlertTriangle size={14} className="text-amber-600" />
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 bg-emerald-50/30">
                                            <div className="flex items-center gap-1">
                                                <span>{dest.lastInsert.duplicates}</span>
                                                {dest.lastInsert.duplicates !== '-' && parseFloat(dest.lastInsert.duplicates) > 5 && (
                                                    <XCircle size={14} className="text-red-600" />
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 bg-emerald-50/30 text-center">
                                            <button 
                                                onClick={() => navigate(`/dataflow/destination/${dest.id}/validate`)}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors shadow-sm"
                                            >
                                                <Eye size={14} />
                                                View
                                            </button>
                                        </td>
                                        {/* Overall Collection Data */}
                                        <td className="px-4 py-4 bg-blue-50/30 border-l-2 border-blue-200">
                                            <div className="font-bold font-['Outfit'] text-[var(--text-main)]">{dest.overall.totalRecords}</div>
                                        </td>
                                        <td className="px-4 py-4 bg-blue-50/30">
                                            <div className="flex items-center gap-1">
                                                <span>{dest.overall.completeness}</span>
                                                {parseInt(dest.overall.completeness) >= 95 && (
                                                    <CheckCircle size={14} className="text-emerald-600" />
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 bg-blue-50/30">
                                            <div className="flex items-center gap-1">
                                                <span>{dest.overall.accuracy}</span>
                                                {parseInt(dest.overall.accuracy) >= 95 && (
                                                    <CheckCircle size={14} className="text-emerald-600" />
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 bg-blue-50/30">
                                            <div>{dest.overall.duplicates}</div>
                                        </td>
                                        <td className="px-4 py-4 bg-blue-50/30">
                                            <StatusBadge status={dest.overall.status} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DestinationDataflow;
