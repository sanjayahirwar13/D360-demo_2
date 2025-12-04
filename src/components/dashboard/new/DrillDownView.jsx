import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, AlertTriangle, XCircle, Clock, ChevronRight, TrendingDown } from 'lucide-react';
import { HiDatabase, HiPlay, HiServer, HiGlobeAlt, HiCheckCircle, HiChartBar } from 'react-icons/hi';
import { MdSpeed, MdWarning, MdError } from 'react-icons/md';

// Level 1: Metric Summary List
const MetricSummaryList = ({ metric, data, onSelectItem, onBack }) => {
    const { summary } = data;
    
    const getMetricIcon = () => {
        const icons = {
            records: HiDatabase,
            scrapers: HiPlay,
            runs: HiChartBar,
            servers: HiServer,
            sources: HiGlobeAlt,
            completeness: HiCheckCircle,
            accuracy: MdSpeed
        };
        return icons[metric] || HiDatabase;
    };

    const MetricIcon = getMetricIcon();

    return (
        <div className="card border border-[var(--border)] shadow-sm">
            {/* Header Section */}
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[var(--border)]">
                <button 
                    onClick={onBack} 
                    className="p-2 hover:bg-orange-50 rounded-lg transition-all hover:text-[var(--primary)] text-[var(--text-secondary)]"
                >
                    <ArrowLeft size={19} strokeWidth={2} />
                </button>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-[var(--primary)] shadow-sm">
                    <MetricIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                    <h2 className="text-[18px] font-bold text-[var(--text-main)] capitalize mb-0.5 tracking-tight">{metric} Analysis</h2>
                    <p className="text-[12px] text-[var(--text-secondary)] flex items-center gap-2">
                        {summary.avg && `Average: ${summary.avg}${metric === 'completeness' || metric === 'accuracy' ? '%' : ''}`}
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-50 text-red-600 text-xs font-semibold\">
                            <TrendingDown size={12} strokeWidth={2.5} />
                            {Math.abs(summary.change)}%
                        </span>
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                        {metric === 'records' ? 'Failed Scrapers' :
                            metric === 'scrapers' ? 'Inactive Scrapers' :
                                metric === 'runs' ? 'Missing Runs by Scraper' :
                                    metric === 'servers' ? 'Inactive Servers' :
                                        metric === 'sources' ? 'Unreachable Sources' :
                                            'Scrapers Below Threshold'}
                    </h3>
                    <span className="text-xs font-semibold text-[var(--text-muted)]">{summary.items.length} items</span>
                </div>

                <div className="grid gap-2">
                    {summary.items.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => onSelectItem(item.id)}
                            className="flex items-center justify-between p-3.5 border border-[var(--border)] rounded-lg hover:bg-orange-50 hover:border-orange-200 cursor-pointer transition-all group hover:shadow-sm"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                                <span className="font-semibold text-[var(--text-main)] text-[13px]">{item.name}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <span className="text-[12px] text-red-600 font-bold px-2 py-0.5 bg-red-50 rounded-md">{item.value}</span>
                                <ChevronRight size={16} className="text-[var(--primary)] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" strokeWidth={2.5} />
                            </div>
                        </div>
                    ))}
                </div>

                {summary.missing && (
                    <div className="mt-6 p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200">
                        <div className="flex items-center gap-2">
                            <MdError className="w-5 h-5 text-red-600" />
                            <p className="text-red-700 font-bold text-sm">Total missing: {summary.missing.toLocaleString()} records</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Level 2: Item Detail View
const ItemDetailView = ({ metric, itemId, data, onBack, onViewSample }) => {
    const detail = data.details[itemId];

    if (!detail) return <div>Loading...</div>;

    return (
        <div className="card border border-[var(--border)] shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[var(--border)]">
                <button 
                    onClick={onBack} 
                    className="p-2 hover:bg-orange-50 rounded-lg transition-all hover:text-[var(--primary)] text-[var(--text-secondary)]"
                >
                    <ArrowLeft size={19} strokeWidth={2} />
                </button>
                <div>
                    <h2 className="text-[18px] font-bold text-[var(--text-main)] mb-0.5 tracking-tight">{detail.name}</h2>
                    <p className="text-[12px] text-[var(--text-secondary)]">Detailed Analysis</p>
                </div>
            </div>

            <div className="grid gap-6">
                {/* Status Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-3.5 bg-gradient-to-br from-red-50 to-orange-50 rounded-lg border border-red-100">
                        <span className="text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wide block mb-1.5">Status</span>
                        <div className="flex items-center gap-1.5">
                            <XCircle size={18} className="text-red-600" strokeWidth={2.5} />
                            <span className="font-bold text-[14px] text-[var(--text-main)]">{detail.status || 'Failed'}</span>
                        </div>
                    </div>
                    
                    <div className="p-3.5 bg-white rounded-lg border border-[var(--border)]">
                        <span className="text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wide block mb-1.5">Last Activity</span>
                        <div className="flex items-center gap-1.5">
                            <Clock size={16} className="text-[var(--primary)]" strokeWidth={2} />
                            <span className="font-semibold text-[13px] text-[var(--text-main)]">{detail.lastRun || detail.lastSeen || detail.lastAccessible || 'N/A'}</span>
                        </div>
                    </div>
                    
                    {detail.records !== undefined && (
                        <div className="p-4 bg-white rounded-xl border border-[var(--border)]">
                            <span className="text-[11px] text-[var(--text-secondary)] uppercase font-bold tracking-wide block mb-2">Records</span>
                            <p className="font-bold text-[15px] text-[var(--text-main)]">
                                {detail.records} 
                                <span className="text-[var(--text-muted)] text-[12px] font-normal ml-1">/ {detail.expected || 'N/A'}</span>
                            </p>
                        </div>
                    )}
                    
                    {detail.assignedScrapers !== undefined && (
                        <div className="p-3.5 bg-white rounded-lg border border-[var(--border)]">
                            <span className="text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wide block mb-1.5">Assigned Scrapers</span>
                            <p className="font-bold text-[15px] text-[var(--text-main)]">{detail.assignedScrapers}</p>
                        </div>
                    )}
                    
                    {detail.usedBy && (
                        <div className="p-3.5 bg-white rounded-lg border border-[var(--border)]">
                            <span className="text-[10px] text-[var(--text-secondary)] uppercase font-bold tracking-wide block mb-1.5">Used By</span>
                            <p className="font-bold text-[15px] text-[var(--text-main)]">{detail.usedBy}</p>
                        </div>
                    )}
                    
                    {detail.completeness && (
                        <div className="p-4 bg-white rounded-xl border border-[var(--border)]">
                            <span className="text-[11px] text-[var(--text-secondary)] uppercase font-bold tracking-wide block mb-2">Completeness</span>
                            <p className="font-bold text-[15px] text-red-600">{detail.completeness}</p>
                        </div>
                    )}
                    
                    {detail.accuracy && (
                        <div className="p-4 bg-white rounded-xl border border-[var(--border)]">
                            <span className="text-[11px] text-[var(--text-secondary)] uppercase font-bold tracking-wide block mb-2">Accuracy</span>
                            <p className="font-bold text-[15px] text-red-600">{detail.accuracy}</p>
                        </div>
                    )}
                </div>

                {/* Completeness Summary Section */}
                {metric === 'completeness' && detail.recordsAnalyzed && (
                    <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                                <span className="text-[11px] text-blue-700 font-bold uppercase tracking-wide block mb-1">Completeness</span>
                                <p className="text-[16px] font-bold text-blue-900">{detail.completeness}</p>
                            </div>
                            <div>
                                <span className="text-[11px] text-blue-700 font-bold uppercase tracking-wide block mb-1">Records Analyzed</span>
                                <p className="text-[16px] font-bold text-blue-900">{detail.recordsAnalyzed.toLocaleString()}</p>
                            </div>
                            <div>
                                <span className="text-[11px] text-blue-700 font-bold uppercase tracking-wide block mb-1">Incomplete Records</span>
                                <p className="text-[16px] font-bold text-blue-900">{detail.incompleteRecords.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Accuracy Summary Section */}
                {metric === 'accuracy' && detail.recordsAnalyzed && (
                    <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                                <span className="text-[11px] text-green-700 font-bold uppercase tracking-wide block mb-1">Accuracy</span>
                                <p className="text-[16px] font-bold text-green-900">{detail.accuracy}</p>
                            </div>
                            <div>
                                <span className="text-[11px] text-green-700 font-bold uppercase tracking-wide block mb-1">Records Analyzed</span>
                                <p className="text-[16px] font-bold text-green-900">{detail.recordsAnalyzed.toLocaleString()}</p>
                            </div>
                            <div>
                                <span className="text-[11px] text-green-700 font-bold uppercase tracking-wide block mb-1">Inaccurate Records</span>
                                <p className="text-[16px] font-bold text-green-900">{detail.inaccurateRecords.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Issue Alert */}
                {detail.issue && (
                    <div className="p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-200">
                        <h4 className="text-[13px] font-bold text-orange-900 mb-2.5 flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center">
                                <AlertTriangle size={16} className="text-orange-600" strokeWidth={2.5} />
                            </div>
                            Issue Diagnosis
                        </h4>
                        <p className="text-[12px] text-orange-800 leading-relaxed pl-9">{detail.issue}</p>
                    </div>
                )}

                {/* Affected Scrapers Section - for servers and sources */}
                {detail.affected && detail.affected.length > 0 && (
                    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                        <h4 className="text-[13px] font-bold text-purple-900 mb-3 flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-purple-100 flex items-center justify-center">
                                <HiPlay className="w-4 h-4 text-purple-600" />
                            </div>
                            Affected Scrapers
                        </h4>
                        <div className="pl-9 space-y-2">
                            {detail.affected.map((scraper, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-[12px] text-purple-800">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                                    <span className="font-semibold">{scraper}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Missing Fields List */}
                {detail.missingFields && (
                    <div>
                        <h4 className="text-[13px] font-bold text-[var(--text-main)] mb-3 flex items-center gap-1.5">
                            <MdWarning className="text-orange-500" size={16} />
                            Missing Fields
                        </h4>
                        <div className="space-y-2">
                            {detail.missingFields.map((field, idx) => (
                                <div key={idx} className="flex justify-between items-center p-3 bg-white border border-[var(--border)] rounded-lg hover:border-orange-200 transition-colors">
                                    <span className="font-mono text-[12px] font-semibold text-[var(--primary)]">{field.field}</span>
                                    <span className="text-[12px] text-[var(--text-secondary)] font-medium">{field.count} records ({field.pct})</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {detail.inaccurateFields && (
                    <div>
                        <h4 className="text-sm font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
                            <MdWarning className="text-orange-500" size={18} />
                            Inaccurate Fields
                        </h4>
                        <div className="space-y-2.5">
                            {detail.inaccurateFields.map((field, idx) => (
                                <div key={idx} className="flex justify-between items-center p-3.5 bg-white border border-[var(--border)] rounded-xl hover:border-orange-200 transition-colors">
                                    <span className="font-mono text-[13px] font-semibold text-[var(--primary)]">{field.field}</span>
                                    <span className="text-[13px] text-[var(--text-secondary)] font-medium">{field.count} records ({field.pct})</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-3 mt-2 pt-4 border-t border-[var(--border)]">
                    {detail.actions?.map((action, idx) => (
                        <button key={idx} className="btn btn-outline btn-sm text-[13px] font-semibold">
                            {action}
                        </button>
                    ))}
                    {(metric === 'completeness' || metric === 'accuracy') && (
                        <button onClick={onViewSample} className="btn btn-primary btn-sm text-[13px] font-semibold">
                            View Sample Records
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

// Level 3: Sample Records View (Deep Dive)
const SampleRecordsView = ({ metric, itemId, data, onBack }) => {
    const detail = data.details[itemId];
    const samples = detail?.sampleRecords || [];

    return (
        <div className="card border border-[var(--border)] shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[var(--border)]">
                <button 
                    onClick={onBack} 
                    className="p-2 hover:bg-orange-50 rounded-lg transition-all hover:text-[var(--primary)] text-[var(--text-secondary)]"
                >
                    <ArrowLeft size={19} strokeWidth={2} />
                </button>
                <div>
                    <h2 className="text-[18px] font-bold text-[var(--text-main)] mb-0.5 tracking-tight">Sample Records</h2>
                    <p className="text-[12px] text-[var(--text-secondary)]">{detail.name} - Data Comparison</p>
                </div>
            </div>

            <div className="space-y-4">
                {samples.map((record, idx) => (
                    <div key={idx} className="border border-[var(--border)] rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                        {/* Record Header */}
                        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 px-4 py-2.5 border-b border-orange-200 flex justify-between items-center">
                            <span className="text-[11px] font-mono font-semibold text-[var(--text-main)]">Record ID: {record.id}</span>
                            <span className="badge badge-warning text-[10px] font-bold">Issue Detected</span>
                        </div>
                        
                        {/* Data Comparison Grid */}
                        <div className="grid md:grid-cols-2 divide-x divide-[var(--border)]">
                            {/* MongoDB Data */}
                            <div className="p-4">
                                <div className="flex items-center gap-1.5 mb-3">
                                    <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center">
                                        <HiDatabase className="w-[15px] h-[15px] text-emerald-600" />
                                    </div>
                                    <h5 className="text-[11px] font-bold text-[var(--text-main)] uppercase tracking-wide">MongoDB Data</h5>
                                </div>
                                <pre className="text-[11px] bg-slate-900 text-emerald-400 p-3 rounded-lg overflow-x-auto font-mono leading-relaxed">
                                    {JSON.stringify(record.mongo, null, 2)}
                                </pre>
                            </div>
                            
                            {/* Website Data */}
                            <div className="p-4 bg-gradient-to-br from-blue-50/30 to-transparent">
                                <div className="flex items-center gap-1.5 mb-3">
                                    <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
                                        <HiGlobeAlt className="w-[15px] h-[15px] text-blue-600" />
                                    </div>
                                    <h5 className="text-[11px] font-bold text-[var(--text-main)] uppercase tracking-wide">Website Data</h5>
                                </div>
                                <div className="space-y-2">
                                    {Object.entries(record.web).map(([key, val]) => (
                                        <div key={key} className="p-2.5 bg-white rounded-lg border border-blue-100">
                                            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wide font-semibold block mb-0.5">{key}</span>
                                            <span className="text-[12px] font-semibold text-[var(--text-main)]">{val}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-[var(--border)]">
                <button className="btn btn-outline btn-sm text-[13px] font-semibold">Next 10</button>
                <button className="btn btn-outline btn-sm text-[13px] font-semibold">Export All</button>
                <button className="btn btn-primary btn-sm text-[13px] font-semibold">Create Ticket</button>
            </div>
        </div>
    );
};


const DrillDownView = ({ metric, data, onBack }) => {
    const [viewLevel, setViewLevel] = useState(1); // 1: List, 2: Detail, 3: Sample
    const [selectedItemId, setSelectedItemId] = useState(null);

    const handleSelectItem = (id) => {
        setSelectedItemId(id);
        setViewLevel(2);
    };

    const handleViewSample = () => {
        setViewLevel(3);
    };

    const handleBack = () => {
        if (viewLevel === 3) {
            setViewLevel(2);
        } else if (viewLevel === 2) {
            setViewLevel(1);
            setSelectedItemId(null);
        } else {
            onBack();
        }
    };

    const metricData = data.drillDown[metric];

    if (!metricData) return <div className="p-4 text-center">No drill-down data available for this metric. <button onClick={onBack} className="text-blue-500 underline">Go Back</button></div>;

    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            {viewLevel === 1 && (
                <MetricSummaryList
                    metric={metric}
                    data={metricData}
                    onSelectItem={handleSelectItem}
                    onBack={handleBack}
                />
            )}
            {viewLevel === 2 && (
                <ItemDetailView
                    metric={metric}
                    itemId={selectedItemId}
                    data={metricData}
                    onBack={handleBack}
                    onViewSample={handleViewSample}
                />
            )}
            {viewLevel === 3 && (
                <SampleRecordsView
                    metric={metric}
                    itemId={selectedItemId}
                    data={metricData}
                    onBack={handleBack}
                />
            )}
        </div>
    );
};

export default DrillDownView;
