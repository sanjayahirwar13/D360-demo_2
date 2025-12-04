import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Area,
    AreaChart,
    ComposedChart,
    Line
} from 'recharts';
import { HiDatabase, HiPlay, HiServer, HiGlobeAlt, HiCheckCircle, HiChartBar } from 'react-icons/hi';
import { MdSpeed } from 'react-icons/md';

const DashboardGraph = ({ metric, data, period, onPeriodChange, onMetricChange }) => {
    // Configuration for each metric type
    const getChartConfig = (metric) => {
        const configs = {
            records: {
                bars: [
                    { key: 'total', name: 'Total Records', color: '#FF6B00', stackId: null },
                    { key: 'missing', name: 'Missing Records', color: '#FFA726', stackId: null }
                ],
                yAxisLabel: 'Records',
                icon: HiDatabase,
                title: 'Records Overview'
            },
            scrapers: {
                bars: [
                    { key: 'active', name: 'Active', color: '#FF6B00', stackId: 'a' },
                    { key: 'inactive', name: 'Inactive', color: '#FFE0CC', stackId: 'a' }
                ],
                yAxisLabel: 'Scrapers',
                icon: HiPlay,
                title: 'Scrapers Status'
            },
            runs: {
                bars: [
                    { key: 'completed', name: 'Completed', color: '#FF6B00', stackId: 'a' },
                    { key: 'missed', name: 'Missed', color: '#FFE0CC', stackId: 'a' }
                ],
                yAxisLabel: 'Runs',
                icon: HiChartBar,
                title: 'Run Statistics'
            },
            servers: {
                bars: [
                    { key: 'active', name: 'Active', color: '#FF6B00', stackId: 'a' },
                    { key: 'inactive', name: 'Inactive', color: '#FFE0CC', stackId: 'a' }
                ],
                yAxisLabel: 'Servers',
                icon: HiServer,
                title: 'Server Status'
            },
            sources: {
                bars: [
                    { key: 'reachable', name: 'Reachable', color: '#FF6B00', stackId: 'a' },
                    { key: 'unreachable', name: 'Unreachable', color: '#FFE0CC', stackId: 'a' }
                ],
                yAxisLabel: 'Sources',
                icon: HiGlobeAlt,
                title: 'Sources Health'
            },
            completeness: {
                bars: [
                    { key: 'avg', name: 'Avg Completeness (%)', color: '#FF6B00', stackId: null, yAxisId: 'left' },
                    { key: 'missingFields', name: 'Missing Fields', color: '#FFA726', stackId: null, yAxisId: 'right' }
                ],
                yAxisLabel: '%',
                rightYAxisLabel: 'Fields',
                icon: HiCheckCircle,
                title: 'Data Completeness'
            },
            accuracy: {
                bars: [
                    { key: 'avg', name: 'Avg Accuracy (%)', color: '#FF6B00', stackId: null, yAxisId: 'left' },
                    { key: 'inaccurateRecords', name: 'Inaccurate Records', color: '#FFA726', stackId: null, yAxisId: 'right' }
                ],
                yAxisLabel: '%',
                rightYAxisLabel: 'Records',
                icon: MdSpeed,
                title: 'Data Accuracy'
            }
        };
        
        return configs[metric] || { bars: [], yAxisLabel: '', icon: HiChartBar, title: 'Dashboard' };
    };

    const config = getChartConfig(metric);
    const MetricIcon = config.icon;

    const periods = [
        { value: '1d', label: '24H' },
        { value: '7d', label: '7D' },
        { value: '30d', label: '30D' }
    ];

    const metrics = [
        { value: 'records', label: 'Records', icon: HiDatabase },
        { value: 'scrapers', label: 'Scrapers', icon: HiPlay },
        { value: 'runs', label: 'Runs', icon: HiChartBar },
        { value: 'servers', label: 'Servers', icon: HiServer },
        { value: 'sources', label: 'Sources', icon: HiGlobeAlt },
        { value: 'completeness', label: 'Completeness', icon: HiCheckCircle },
        { value: 'accuracy', label: 'Accuracy', icon: MdSpeed }
    ];

    return (
        <div className="card w-full flex flex-col border border-[var(--border)] shadow-sm">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-[var(--border)]">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-[var(--primary)]">
                        <MetricIcon className="w-[18px] h-[18px]" />
                    </div>
                    <div>
                        <h2 className="text-[17px] font-bold text-[var(--text-main)] tracking-tight">{config.title}</h2>
                        <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">Real-time analytics</p>
                    </div>
                </div>
                
                {/* Controls */}
                <div className="flex items-center gap-2.5">
                    {/* Metric Selector */}
                    <div className="relative">
                        <select
                            value={metric}
                            onChange={(e) => onMetricChange(e.target.value)}
                            className="appearance-none bg-white border border-[var(--border)] text-[var(--text-main)] text-[13px] rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] pl-3 pr-9 py-2 transition-all cursor-pointer hover:border-orange-300"
                        >
                            {metrics.map((m) => (
                                <option key={m.value} value={m.value}>{m.label}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[var(--text-secondary)]">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    {/* Period Selector - Button Group */}
                    <div className="inline-flex rounded-lg border border-[var(--border)] bg-white p-0.5 shadow-sm">
                        {periods.map((p) => (
                            <button
                                key={p.value}
                                onClick={() => onPeriodChange(p.value)}
                                className={`px-3.5 py-1.5 text-[13px] font-semibold rounded-md transition-all ${
                                    period === p.value
                                        ? 'bg-[var(--primary)] text-white shadow-sm'
                                        : 'text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-orange-50'
                                }`}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chart Section */}
            <div className="flex-1 w-full" style={{ minHeight: '350px' }}>
                {period === '30d' ? (
                    // Scrollable container for 30 days
                    <div className="w-full h-[350px] overflow-x-auto overflow-y-hidden">
                        <div style={{ width: `${data.length * 50}px`, minWidth: '100%', height: '350px' }}>
                            <ResponsiveContainer width="100%" height={350}>
                                <BarChart
                                    data={data}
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
                                        yAxisId="left"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
                                        width={50}
                                    />
                                    {config.rightYAxisLabel && (
                                        <YAxis
                                            yAxisId="right"
                                            orientation="right"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
                                            width={50}
                                        />
                                    )}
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

                                    {config.bars.map((bar, index) => (
                                        <Bar
                                            key={bar.key}
                                            dataKey={bar.key}
                                            name={bar.name}
                                            stackId={bar.stackId}
                                            fill={index === 0 ? 'url(#colorPrimary)' : 'url(#colorSecondary)'}
                                            radius={bar.stackId ? [0, 0, 0, 0] : [8, 8, 0, 0]}
                                            yAxisId={bar.yAxisId || 'left'}
                                            maxBarSize={40}
                                        />
                                    ))}
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                ) : (
                    // Regular non-scrollable chart for 1d and 7d
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart
                            data={data}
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
                                tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
                                dy={10}
                            />
                            <YAxis
                                yAxisId="left"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
                                width={50}
                            />
                            {config.rightYAxisLabel && (
                                <YAxis
                                    yAxisId="right"
                                    orientation="right"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
                                    width={50}
                                />
                            )}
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

                            {config.bars.map((bar, index) => (
                                <Bar
                                    key={bar.key}
                                    dataKey={bar.key}
                                    name={bar.name}
                                    stackId={bar.stackId}
                                    fill={index === 0 ? 'url(#colorPrimary)' : 'url(#colorSecondary)'}
                                    radius={bar.stackId ? [0, 0, 0, 0] : [8, 8, 0, 0]}
                                    yAxisId={bar.yAxisId || 'left'}
                                    maxBarSize={40}
                                />
                            ))}
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
};

export default DashboardGraph;
