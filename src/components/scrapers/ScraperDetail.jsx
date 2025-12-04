import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Pause, Settings, Globe, Database, Server, Clock, AlertTriangle, CheckCircle, ArrowLeft, TrendingUp, TrendingDown, Info, XCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ScraperDetail = () => {
    const { id } = useParams();

    // Mock logic to determine state based on ID
    // ID 6 is "My New Scraper" -> Onboarding mode
    const isNew = id === '6';

    if (isNew) {
        return <ScraperOnboarding />;
    }

    return <ScraperHealthy />;
};

const ScraperHealthy = () => {
    const [selectedMetric, setSelectedMetric] = useState('Records');
    const [selectedRunDetail, setSelectedRunDetail] = useState(null);

    const handleRunClick = (run) => {
        setSelectedRunDetail(run);
    };

    // Mock data for last 30 days (stacked bars: success/failed)
    const performanceData = [
        { date: '12/1', successful: 1200, failed: 50 },
        { date: '12/2', successful: 1180, failed: 0 },
        { date: '12/3', successful: 1220, failed: 30 },
        { date: '12/4', successful: 1190, failed: 0 },
        { date: '12/5', successful: 1210, failed: 0 },
        { date: '12/6', successful: 1230, failed: 0 },
        { date: '12/7', successful: 1200, failed: 0 },
        { date: '12/8', successful: 1250, failed: 0 },
        { date: '12/9', successful: 1180, failed: 70 },
        { date: '12/10', successful: 1190, failed: 0 },
        { date: '12/11', successful: 1210, failed: 0 },
        { date: '12/12', successful: 1230, failed: 0 },
        { date: '12/13', successful: 1220, failed: 0 },
        { date: '12/14', successful: 1240, failed: 0 },
        { date: '12/15', successful: 1200, failed: 0 },
        { date: '12/16', successful: 1210, failed: 0 },
        { date: '12/17', successful: 1230, failed: 0 },
        { date: '12/18', successful: 1250, failed: 0 },
        { date: '12/19', successful: 1240, failed: 0 },
        { date: '12/20', successful: 1260, failed: 0 },
        { date: '12/21', successful: 1270, failed: 0 },
        { date: '12/22', successful: 1280, failed: 0 },
        { date: '12/23', successful: 1290, failed: 0 },
        { date: '12/24', successful: 1250, failed: 0 },
        { date: '12/25', successful: 1260, failed: 0 },
        { date: '12/26', successful: 1270, failed: 0 },
        { date: '12/27', successful: 1280, failed: 0 },
        { date: '12/28', successful: 1290, failed: 0 },
        { date: '12/29', successful: 1300, failed: 0 },
        { date: '12/30', successful: 1247, failed: 0 },
    ];

    // Mock recent runs data (sorted by issues first)
    const recentRuns = [
        { id: '#1233', status: 'Failed', records: 45, completeness: '78%', accuracy: '78%', time: '6h ago', severity: 'critical' },
        { id: '#1231', status: 'Warning', records: 1102, completeness: '92%', accuracy: '89%', time: '13h ago', severity: 'warning' },
        { id: '#1234', status: 'Success', records: 1247, completeness: '96%', accuracy: '94%', time: '5m ago', severity: 'success' },
        { id: '#1232', status: 'Success', records: 1389, completeness: '98%', accuracy: '97%', time: '7h ago', severity: 'success' },
        { id: '#1230', status: 'Success', records: 1350, completeness: '97%', accuracy: '96%', time: '14h ago', severity: 'success' },
    ];

    const calculateChange = (current, average) => {
        const diff = current - average;
        const percentChange = ((diff / average) * 100).toFixed(1);
        return { diff, percentChange, isNegative: diff < 0 };
    };

    // Comparison data (current vs last 5 runs average)
    const metricsComparison = {
        records: { current: 1247, average: 1380 },
        runs: { current: 23, total: 24, average: 24 },
        server: { name: 'Server-A', status: 'Active' },
        completeness: { current: 96, average: 98 },
        accuracy: { current: 94, average: 97 },
    };

    const recordsChange = calculateChange(metricsComparison.records.current, metricsComparison.records.average);
    const runsChange = calculateChange(metricsComparison.runs.current, metricsComparison.runs.average);
    const completenessChange = calculateChange(metricsComparison.completeness.current, metricsComparison.completeness.average);
    const accuracyChange = calculateChange(metricsComparison.accuracy.current, metricsComparison.accuracy.average);

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/scrapers" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-main mb-2">Amazon Products</h1>
                        <div className="text-sm text-secondary flex items-center gap-3">
                            <span className="flex items-center gap-1.5">
                                <Globe size={14} /> 
                                amazon.com/products
                            </span>
                            <span>→</span>
                            <span>Collection: <strong className="font-mono">BL_main_products</strong></span>
                        </div>
                        <div className="text-sm text-secondary mt-1">
                            Owner: <strong>Data Eng</strong>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-outline gap-2"><Pause size={16} /> Disable</button>
                    <button className="btn btn-outline gap-2"><Settings size={16} /> Config</button>
                    <button className="btn btn-primary gap-2"><Play size={16} /> Run Now</button>
                </div>
            </div>

            {/* Metrics Boxes with Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <ComparisonMetricCard
                    title="RECORDS"
                    current={metricsComparison.records.current.toLocaleString()}
                    average={metricsComparison.records.average.toLocaleString()}
                    change={recordsChange}
                />
                <ComparisonMetricCard
                    title="RUNS"
                    current={`${metricsComparison.runs.current}/${metricsComparison.runs.total}`}
                    average={`${metricsComparison.runs.average}/${metricsComparison.runs.total}`}
                    change={runsChange}
                />
                <ServerMetricCard
                    title="SERVER"
                    name={metricsComparison.server.name}
                    status={metricsComparison.server.status}
                />
                <ComparisonMetricCard
                    title="COMPLETENESS"
                    current={`${metricsComparison.completeness.current}%`}
                    average={`${metricsComparison.completeness.average}%`}
                    change={completenessChange}
                />
                <ComparisonMetricCard
                    title="ACCURACY"
                    current={`${metricsComparison.accuracy.current}%`}
                    average={`${metricsComparison.accuracy.average}%`}
                    change={accuracyChange}
                />
            </div>

            {/* Performance Graph */}
            <div className="card border border-[var(--border)] shadow-sm">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-[var(--border)]">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-[var(--primary)]">
                            <Database className="w-[18px] h-[18px]" />
                        </div>
                        <div>
                            <h2 className="text-[17px] font-bold text-[var(--text-main)] tracking-tight">Performance Overview</h2>
                            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">Last 30 Days</p>
                        </div>
                    </div>
                    
                    {/* Metric Selector */}
                    <div className="relative">
                        <select
                            value={selectedMetric}
                            onChange={(e) => setSelectedMetric(e.target.value)}
                            className="appearance-none bg-white border border-[var(--border)] text-[var(--text-main)] text-[13px] rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] pl-3 pr-9 py-2 transition-all cursor-pointer hover:border-orange-300"
                        >
                            <option>Records</option>
                            <option>Runs</option>
                            <option>Completeness</option>
                            <option>Accuracy</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[var(--text-secondary)]">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
                
                {/* Chart Section - Scrollable for 30 days */}
                <div className="w-full h-[350px] overflow-x-auto overflow-y-hidden">
                    <div style={{ width: `${performanceData.length * 50}px`, minWidth: '100%', height: '350px' }}>
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart
                                data={performanceData}
                                margin={{
                                    top: 10,
                                    right: 30,
                                    left: 10,
                                    bottom: 5,
                                }}
                            >
                                <defs>
                                    <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.9}/>
                                        <stop offset="95%" stopColor="#FF6B00" stopOpacity={0.7}/>
                                    </linearGradient>
                                    <linearGradient id="colorSecondary" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FFA726" stopOpacity={0.6}/>
                                        <stop offset="95%" stopColor="#FFA726" stopOpacity={0.4}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 500 }}
                                    dy={10}
                                    angle={-45}
                                    textAnchor="end"
                                    height={60}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
                                    width={50}
                                    tickFormatter={(value) => {
                                        if (value >= 1000) {
                                            return `${(value / 1000).toFixed(1)}k`;
                                        }
                                        return value;
                                    }}
                                />
                                <Tooltip
                                    cursor={{ fill: '#FFF5ED', opacity: 0.5 }}
                                    contentStyle={{ 
                                        borderRadius: '12px', 
                                        border: '1px solid #FFE0CC',
                                        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                                        padding: '12px',
                                        backgroundColor: '#FFFFFF'
                                    }}
                                    labelStyle={{ fontWeight: 600, color: '#1A1A1A', marginBottom: '4px' }}
                                    itemStyle={{ fontSize: '13px', padding: '2px 0' }}
                                />
                                <Legend 
                                    wrapperStyle={{ paddingTop: '20px' }}
                                    iconType="circle"
                                    iconSize={10}
                                />
                                <Bar 
                                    dataKey="successful" 
                                    stackId="a" 
                                    fill="url(#colorPrimary)" 
                                    name="Successful"
                                    radius={[0, 0, 0, 0]}
                                    maxBarSize={40}
                                />
                                <Bar 
                                    dataKey="failed" 
                                    stackId="a" 
                                    fill="url(#colorSecondary)" 
                                    name="Failed"
                                    radius={[8, 8, 0, 0]}
                                    maxBarSize={40}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Runs (Issues First) */}
            <div className="card p-0 overflow-hidden">
                <div className="p-6 pb-4">
                    <h3 className="font-bold text-[var(--text-main)]">Recent Runs</h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">Sorted by issues first</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-y border-[var(--border)]">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Run ID</th>
                                <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Records</th>
                                <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Complete</th>
                                <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Accuracy</th>
                                <th className="px-6 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Time</th>
                                <th className="px-6 py-3 text-center text-xs font-bold text-[var(--text-main)] uppercase tracking-wider"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                            {recentRuns.map((run) => (
                                <tr key={run.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <Link 
                                            to={`/jobs/${run.id}`}
                                            className="font-mono text-sm text-blue-600 hover:underline"
                                        >
                                            {run.id}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4">
                                        <RunStatusBadge status={run.status} />
                                    </td>
                                    <td className="px-6 py-4 font-medium font-['Outfit']">
                                        {run.records.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-[var(--text-secondary)]">{run.completeness}</td>
                                    <td className="px-6 py-4 text-[var(--text-secondary)]">{run.accuracy}</td>
                                    <td className="px-6 py-4 text-[var(--text-secondary)] text-sm">{run.time}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => handleRunClick(run)}
                                            className="p-2 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-slate-100 rounded-lg transition-colors"
                                            title="View details"
                                        >
                                            <Info size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Run Detail Modal */}
            {selectedRunDetail && (
                <RunDetailModal 
                    run={selectedRunDetail} 
                    onClose={() => setSelectedRunDetail(null)} 
                />
            )}
        </div>
    );
};

const ComparisonMetricCard = ({ title, current, average, change }) => {
    const getStatusIcon = () => {
        if (Math.abs(parseFloat(change.percentChange)) < 2) {
            return <CheckCircle size={16} className="text-emerald-600" />;
        }
        return change.isNegative ? 
            <AlertTriangle size={16} className="text-amber-600" /> : 
            <CheckCircle size={16} className="text-emerald-600" />;
    };

    const getChangeColor = () => {
        if (Math.abs(parseFloat(change.percentChange)) < 2) return 'text-[var(--text-muted)]';
        return change.isNegative ? 'text-amber-600' : 'text-emerald-600';
    };

    return (
        <div className="card p-4">
            <div className="text-xs font-bold text-[var(--text-muted)] uppercase mb-2">{title}</div>
            <div className="text-2xl font-bold text-[var(--text-main)] font-['Outfit'] mb-1">{current}</div>
            <div className="text-xs text-[var(--text-secondary)] mb-2">vs avg: {average}</div>
            <div className={`flex items-center gap-1.5 text-sm font-medium ${getChangeColor()}`}>
                {change.isNegative ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
                <span>{Math.abs(parseFloat(change.percentChange))}%</span>
                {getStatusIcon()}
            </div>
        </div>
    );
};

const ServerMetricCard = ({ title, name, status }) => {
    return (
        <div className="card p-4">
            <div className="text-xs font-bold text-[var(--text-muted)] uppercase mb-2">{title}</div>
            <div className="text-2xl font-bold text-[var(--text-main)] font-['Outfit'] mb-1">{name}</div>
            <div className="text-xs text-[var(--text-secondary)] mb-2">{status}</div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                <CheckCircle size={16} className="text-emerald-600" />
            </div>
        </div>
    );
};

const RunStatusBadge = ({ status }) => {
    const config = {
        'Failed': { icon: '❌', color: 'bg-red-50 text-red-700 border-red-200' },
        'Warning': { icon: '⚠️', color: 'bg-amber-50 text-amber-700 border-amber-200' },
        'Success': { icon: '✅', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    };

    const { icon, color } = config[status] || config['Success'];

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${color}`}>
            <span>{icon}</span>
            {status.toUpperCase()}
        </span>
    );
};

const RunDetailModal = ({ run, onClose }) => {
    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
                <div className="card m-4">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-[var(--text-main)] mb-1">
                                Run {run.id} - Issue Details
                            </h2>
                            <div className="flex items-center gap-2">
                                <RunStatusBadge status={run.status} />
                                <span className="text-sm text-[var(--text-secondary)]">{run.time}</span>
                            </div>
                        </div>
                        <button 
                            onClick={onClose}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                            <div>
                                <div className="text-xs text-[var(--text-muted)] mb-1">Duration</div>
                                <div className="font-medium">1m 05s <span className="text-xs text-[var(--text-muted)]">(baseline: 3m)</span></div>
                            </div>
                            <div>
                                <div className="text-xs text-[var(--text-muted)] mb-1">Records</div>
                                <div className="font-medium">{run.records} <span className="text-xs text-[var(--text-muted)]">(expected: ~1,400)</span></div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-[var(--text-main)] mb-3">Issues Detected:</h3>
                            <div className="space-y-2">
                                <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                                    <XCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                                    <div className="text-sm">
                                        <strong>Records:</strong> 45 vs 1,380 avg (↓ 97%)
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                                    <XCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                                    <div className="text-sm">
                                        <strong>Completeness:</strong> 78% vs 98% avg (↓ 20%)
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
                                    <XCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                                    <div className="text-sm">
                                        <strong>Accuracy:</strong> 78% vs 97% avg (↓ 19%)
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="flex items-start gap-2 mb-2">
                                <div className="text-lg">🔍</div>
                                <h3 className="font-bold text-[var(--text-main)]">Root Cause:</h3>
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                CSS selector <code className="px-1.5 py-0.5 bg-white rounded font-mono text-xs">'.product-card'</code> found 
                                0 matches after page 3. Pagination failed. Only 45 products scraped vs ~1,400 expected.
                            </p>
                        </div>

                        <div className="flex gap-2 pt-4">
                            <Link 
                                to={`/jobs/${run.id}`}
                                className="btn btn-outline text-sm"
                            >
                                View Full Logs
                            </Link>
                            <button className="btn btn-primary text-sm gap-2">
                                <Play size={14} />
                                Re-run
                            </button>
                            <button className="btn btn-outline text-sm">
                                Create Ticket
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

const ScraperOnboarding = () => (
    <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex items-center gap-4">
            <Link to="/scrapers" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                <ArrowLeft size={20} />
            </Link>
            <div>
                <h1 className="text-2xl font-bold text-main">My New Scraper</h1>
                <div className="flex items-center gap-2 mt-1">
                    <span className="badge badge-neutral">Not Configured</span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-100 text-blue-700">TEST</span>
                </div>
            </div>
        </div>

        {/* Steps */}
        <div>
            <h2 className="text-lg font-bold text-main mb-4">Let's get this scraper ready</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StepCard
                    icon={Globe}
                    title="Add Source"
                    desc="Tell us what to scrape."
                    action="Add sources"
                    items={['Source URL(s)', 'Expected pages', 'Domain tags']}
                />
                <StepCard
                    icon={Database}
                    title="Add Destination"
                    desc="Where should data go?"
                    action="Add destination"
                    items={['Database & Collection', 'Cloud Storage']}
                />
                <StepCard
                    icon={Server}
                    title="Connect Server"
                    desc="Where will this run?"
                    action="Select server"
                    items={['Pick existing server', 'Add new server']}
                />
                <StepCard
                    icon={Clock}
                    title="Schedule & Rules"
                    desc="Success criteria?"
                    action="Configure rules"
                    items={['Schedule (cron)', 'Expected records', 'Required fields']}
                />
            </div>
        </div>

        {/* Placeholder Metrics */}
        <div className="opacity-50 pointer-events-none">
            <h3 className="text-sm font-bold text-muted uppercase mb-4">You'll see insights here once things run</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <MetricCard title="Last Run Records" value="—" sub="Run not started" />
                <MetricCard title="Success Rate" value="—" sub="No history" />
                <MetricCard title="Data Quality" value="—" sub="Requires config" />
                <MetricCard title="Accuracy" value="—" sub="Requires validation" />
                <MetricCard title="Avg Duration" value="—" sub="No runs" />
                <MetricCard title="Next Run" value="—" sub="No schedule" />
            </div>
        </div>
    </div>
);

const MetricCard = ({ title, value, sub, color }) => (
    <div className="card p-4">
        <div className="text-xs font-medium text-muted uppercase mb-1">{title}</div>
        <div className={`text-xl font-bold text-main mb-1 ${color}`}>{value}</div>
        <div className="text-xs text-secondary">{sub}</div>
    </div>
);

const StepCard = ({ icon: Icon, title, desc, action, items }) => (
    <div className="card flex flex-col h-full hover:border-primary/50 transition-colors">
        <div className="w-10 h-10 rounded-lg bg-orange-50 text-primary flex items-center justify-center mb-4">
            <Icon size={20} />
        </div>
        <h3 className="font-bold text-main mb-1">{title}</h3>
        <p className="text-sm text-secondary mb-4">{desc}</p>
        <ul className="text-xs text-muted space-y-1 mb-6 flex-1">
            {items.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                    {item}
                </li>
            ))}
        </ul>
        <button className="btn btn-outline w-full text-sm">{action}</button>
    </div>
);

export default ScraperDetail;
