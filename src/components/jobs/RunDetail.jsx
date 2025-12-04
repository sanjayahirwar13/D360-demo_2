import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Server, AlertTriangle, FileText, Terminal, Play, Ticket, Globe, BarChart3, Download, TrendingUp, TrendingDown, Sparkles, ChevronDown } from 'lucide-react';

const RunDetail = () => {
    const navigate = useNavigate();
    const [logFilter, setLogFilter] = useState('All');
    const [activeLogTab, setActiveLogTab] = useState('scraper');

    // Mock data for comparison
    const comparisonData = {
        baselineRuns: ['#1232', '#1231', '#1230', '#1229', '#1228'],
        current: {
            records: 1247,
            quality: 96,
            accuracy: 94,
            duplicates: 12,
            duration: 192 // in seconds
        },
        average: {
            records: 1380,
            quality: 98,
            accuracy: 97,
            duplicates: 4,
            duration: 185 // in seconds
        }
    };

    const calculateChange = (current, average, invertColor = false) => {
        const diff = current - average;
        const percentChange = ((diff / average) * 100).toFixed(1);
        const isIncrease = diff > 0;
        const isMinimal = Math.abs(parseFloat(percentChange)) < 2;
        
        let color = 'text-[var(--text-muted)]';
        if (!isMinimal) {
            if (invertColor) {
                color = isIncrease ? 'text-red-600' : 'text-emerald-600';
            } else {
                color = isIncrease ? 'text-emerald-600' : 'text-red-600';
            }
        }

        const arrow = isMinimal ? '↔' : (isIncrease ? '↑' : '↓');
        
        return { diff, percentChange, color, arrow };
    };

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    };

    const jumpToFirstError = () => {
        // Scroll to first error in logs
        const errorElement = document.querySelector('.log-error');
        if (errorElement) {
            errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const filterLogs = (logLine, level) => {
        if (logFilter === 'All') return true;
        if (logFilter === 'Errors Only') return level === 'ERROR';
        if (logFilter === 'Warnings Only') return level === 'WARN';
        if (logFilter === 'Errors + Warnings') return level === 'ERROR' || level === 'WARN';
        if (logFilter === 'Info Only') return level === 'INFO' || level === 'DEBUG';
        return true;
    };

    const recordsChange = calculateChange(comparisonData.current.records, comparisonData.average.records);
    const qualityChange = calculateChange(comparisonData.current.quality, comparisonData.average.quality);
    const accuracyChange = calculateChange(comparisonData.current.accuracy, comparisonData.average.accuracy);
    const duplicatesChange = calculateChange(comparisonData.current.duplicates, comparisonData.average.duplicates, true);
    const durationChange = calculateChange(comparisonData.current.duration, comparisonData.average.duration, true);

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/jobs" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-2xl font-bold text-main">Run #job_20251201_143015</h1>
                        <span className="badge badge-success">Success</span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-green-100 text-green-700">PROD</span>
                    </div>
                    <div className="text-sm text-secondary flex items-center gap-4">
                        <span>Amazon Products</span>
                        <span>→</span>
                        <span className="font-mono text-xs">BL_main_products</span>
                        <span>→</span>
                        <span className="flex items-center gap-1"><Server size={14} /> scrapyd-prod-1</span>
                        <span>→</span>
                        <span>Started: 5m ago</span>
                        <span>→</span>
                        <span>Duration: 3m 12s</span>
                    </div>
                </div>
            </div>

            {/* Change 2.3: Quick Actions Bar */}
            <div className="card sticky top-4 z-20 bg-white shadow-md border-2 border-slate-200">
                <div className="flex items-center gap-2">
                    <button className="btn btn-sm btn-outline gap-2">
                        <Play size={16} />
                        Re-run
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Ticket size={16} />
                        Create Ticket
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Globe size={16} />
                        Test Source
                    </button>
                    <button 
                        onClick={() => navigate('/scrapers/1')}
                        className="btn btn-sm btn-outline gap-2"
                    >
                        <BarChart3 size={16} />
                        View Scraper
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Download size={16} />
                        Export Logs
                    </button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <MetricCard title="Records" value="1,247" sub="↑ 3%" />
                <MetricCard title="Data Quality" value="96%" sub="Required fields" />
                <MetricCard title="Accuracy" value="94%" sub="HTML valid" />
                <MetricCard title="Duplicates" value="12" sub="2.4%" />
                <MetricCard title="Avg Resp" value="450ms" sub="HTTP" />
                <MetricCard title="Errors" value="3" sub="Non-fatal" color="text-warning" />
            </div>

            {/* Change 2.1: AI Summary Section */}
            <div className="card bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
                <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={20} className="text-purple-600" />
                    <h3 className="font-bold text-[var(--text-main)] uppercase text-sm">AI Analysis</h3>
                </div>
                
                <div className="space-y-4 text-sm">
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                        This scraper run completed successfully with 1,247 records collected in 3m 12s. 
                        Minor HTTP errors occurred (15 requests returned 500 status), but the scraper's 
                        retry logic handled them effectively. Data quality remains high at 96%.
                    </p>
                    
                    <div className="pt-3 border-t border-purple-200">
                        <div className="font-medium text-[var(--text-main)] mb-2">Recommended action:</div>
                        <p className="text-[var(--text-secondary)]">
                            Monitor source stability. Consider implementing exponential backoff for 500 errors 
                            to reduce duplicate retry attempts.
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-2 pt-3">
                        <button className="btn btn-sm bg-purple-600 hover:bg-purple-700 text-white gap-2">
                            <Globe size={14} />
                            Test Source Now
                        </button>
                        <button className="btn btn-sm btn-outline gap-2">
                            <AlertTriangle size={14} />
                            View Similar Issues
                        </button>
                    </div>
                </div>
            </div>

            {/* Change 2.2: Comparison Section */}
            <div className="card border-2 border-blue-200">
                <div className="flex items-center gap-2 mb-4">
                    <BarChart3 size={20} className="text-blue-600" />
                    <h3 className="font-bold text-[var(--text-main)] uppercase text-sm">
                        Comparison to Last 5 Runs Average
                    </h3>
                </div>
                
                <div className="text-xs text-[var(--text-muted)] mb-4">
                    Baseline: Runs {comparisonData.baselineRuns.map((runId, idx) => (
                        <span key={runId}>
                            <Link to={`/jobs/${runId}`} className="text-[var(--primary)] hover:underline">
                                {runId}
                            </Link>
                            {idx < comparisonData.baselineRuns.length - 1 && ', '}
                        </span>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-[var(--text-muted)] mb-1">Records:</div>
                        <div className="font-semibold text-[var(--text-main)]">
                            1,247 vs 1,380 avg
                        </div>
                        <div className={`text-xs font-medium mt-1 ${recordsChange.color}`}>
                            ({recordsChange.arrow} {Math.abs(recordsChange.diff)} | {recordsChange.percentChange}%)
                        </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-[var(--text-muted)] mb-1">Quality:</div>
                        <div className="font-semibold text-[var(--text-main)]">
                            96% vs 98% avg
                        </div>
                        <div className={`text-xs font-medium mt-1 ${qualityChange.color}`}>
                            ({qualityChange.arrow} {Math.abs(qualityChange.diff).toFixed(1)}% | {qualityChange.percentChange}%)
                        </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-[var(--text-muted)] mb-1">Accuracy:</div>
                        <div className="font-semibold text-[var(--text-main)]">
                            94% vs 97% avg
                        </div>
                        <div className={`text-xs font-medium mt-1 ${accuracyChange.color}`}>
                            ({accuracyChange.arrow} {Math.abs(accuracyChange.diff).toFixed(1)}% | {accuracyChange.percentChange}%)
                        </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-[var(--text-muted)] mb-1">Duplicates:</div>
                        <div className="font-semibold text-[var(--text-main)]">
                            12 vs 4 avg
                        </div>
                        <div className={`text-xs font-medium mt-1 ${duplicatesChange.color}`}>
                            ({duplicatesChange.arrow} {Math.abs(duplicatesChange.diff)} | +{Math.abs(parseFloat(duplicatesChange.percentChange)).toFixed(0)}%)
                        </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-lg">
                        <div className="text-xs text-[var(--text-muted)] mb-1">Duration:</div>
                        <div className="font-semibold text-[var(--text-main)]">
                            {formatDuration(comparisonData.current.duration)} vs {formatDuration(comparisonData.average.duration)} avg
                        </div>
                        <div className={`text-xs font-medium mt-1 ${durationChange.color}`}>
                            ({durationChange.arrow} {Math.abs(durationChange.diff)}s | +{Math.abs(parseFloat(durationChange.percentChange)).toFixed(1)}%)
                        </div>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200">
                    <button 
                        onClick={() => navigate('/jobs?scraper=amazon-products')}
                        className="text-xs text-[var(--primary)] hover:underline font-medium"
                    >
                        View Run History →
                    </button>
                </div>
            </div>

            {/* Timeline */}
            <div className="card">
                <h3 className="text-sm font-bold text-muted uppercase mb-4">Execution Timeline</h3>
                <div className="flex items-center justify-between relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
                    <TimelineStep label="Queued" time="14:30:00" status="done" />
                    <TimelineStep label="Started" time="14:30:15" status="done" />
                    <TimelineStep label="Running" time="14:31:00" status="done" />
                    <TimelineStep label="Finished" time="14:33:27" status="done" />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Logs & Errors (Full Width) */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                    {/* Problem Summary (if failed/warning) */}
                    <div className="card border-l-4 border-l-warning">
                        <h3 className="font-bold text-main mb-3 flex items-center gap-2">
                            <AlertTriangle size={18} className="text-warning" /> Issues Detected
                        </h3>
                        <ul className="list-disc list-inside text-sm text-secondary space-y-2 ml-1">
                            <li>HTTP errors: 15 requests returned 500 from source</li>
                            <li>Duplicates: 12 (2.4% of records)</li>
                        </ul>
                    </div>

                    {/* Logs Panel */}
                    <div className="card flex flex-col h-[500px]">
                        <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
                            <div className="flex gap-4">
                                <button 
                                    onClick={() => setActiveLogTab('scraper')}
                                    className={`text-sm font-medium pb-2 -mb-3 transition-all ${
                                        activeLogTab === 'scraper' 
                                            ? 'font-bold text-primary border-b-2 border-primary' 
                                            : 'text-secondary hover:text-main'
                                    }`}
                                >
                                    Scraper Logs
                                </button>
                                <button 
                                    onClick={() => setActiveLogTab('server')}
                                    className={`text-sm font-medium pb-2 -mb-3 transition-all ${
                                        activeLogTab === 'server' 
                                            ? 'font-bold text-primary border-b-2 border-primary' 
                                            : 'text-secondary hover:text-main'
                                    }`}
                                >
                                    Server Logs
                                </button>
                            </div>
                            <div className="flex gap-2">
                                <button 
                                    onClick={jumpToFirstError}
                                    className="btn btn-ghost btn-sm gap-1 text-xs"
                                    title="Jump to First Error"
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
                            </div>
                        </div>
                        <div className="flex-1 bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-y-auto leading-relaxed">
                            {filterLogs('', 'INFO') && (
                                <div className="text-slate-500 mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 1:</span>
                                    2025-12-01 14:30:15 [INFO] Spider opened
                                </div>
                            )}
                            {filterLogs('', 'INFO') && (
                                <div className="text-slate-500 mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 2:</span>
                                    2025-12-01 14:30:16 [INFO] Crawled (200) &lt;GET https://amazon.com/products&gt; (referer: None)
                                </div>
                            )}
                            {filterLogs('', 'DEBUG') && (
                                <div className="mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 3:</span>
                                    2025-12-01 14:30:18 [DEBUG] Scraped item: Sony Headphones...
                                </div>
                            )}
                            {filterLogs('', 'WARN') && (
                                <div className="text-yellow-400 log-error mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 45:</span>
                                    2025-12-01 14:31:05 [WARN] Retrying request to https://amazon.com/p/123 (500)
                                </div>
                            )}
                            {filterLogs('', 'WARN') && (
                                <div className="text-yellow-400 mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 46:</span>
                                    2025-12-01 14:31:06 [WARN] Retrying request to https://amazon.com/p/123 (500)
                                </div>
                            )}
                            {filterLogs('', 'ERROR') && (
                                <div className="text-red-400 mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 89:</span>
                                    2025-12-01 14:31:08 [ERROR] Gave up retrying https://amazon.com/p/123
                                </div>
                            )}
                            {filterLogs('', 'ERROR') && (
                                <div className="text-red-400 mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 124:</span>
                                    2025-12-01 14:32:15 [ERROR] HTTP 500 on request to /products/page-4
                                </div>
                            )}
                            {filterLogs('', 'ERROR') && (
                                <div className="text-red-400 mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 156:</span>
                                    2025-12-01 14:32:45 [ERROR] Selector '.product-card' not found
                                </div>
                            )}
                            {filterLogs('', 'INFO') && (
                                <div className="mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 234:</span>
                                    2025-12-01 14:33:27 [INFO] Spider closed (finished)
                                </div>
                            )}
                            {filterLogs('', 'INFO') && (
                                <div className="text-green-400 mb-1">
                                    <span className="text-slate-600 mr-3 inline-block w-14 text-right">Line 235:</span>
                                    2025-12-01 14:33:27 [INFO] Dumping Scraper Stats...
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, sub, color }) => (
    <div className="card p-4">
        <div className="text-xs font-medium text-muted uppercase mb-1">{title}</div>
        <div className={`text-xl font-bold text-main mb-1 ${color}`}>{value}</div>
        <div className="text-xs text-secondary">{sub}</div>
    </div>
);

const TimelineStep = ({ label, time, status }) => (
    <div className="flex flex-col items-center bg-card z-10 px-2">
        <div className={`w-3 h-3 rounded-full mb-2 ${status === 'done' ? 'bg-success' : 'bg-slate-300'}`}></div>
        <div className="text-xs font-bold text-main">{label}</div>
        <div className="text-[10px] text-secondary">{time}</div>
    </div>
);

export default RunDetail;
