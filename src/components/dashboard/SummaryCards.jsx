import React from 'react';
import { HiDatabase, HiPlay, HiServer, HiGlobeAlt } from 'react-icons/hi';
import { ResponsiveContainer, Area, AreaChart } from 'recharts';

const SummaryCards = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <Card
                title="Total Records"
                value="45,231"
                percentage="+12.5%"
                label="vs last month"
                icon={HiDatabase}
                graphData={[35, 42, 38, 48, 45, 52, 48, 55, 52, 58, 60]}
                percentageColor="green"
            />
            <Card
                title="Active Scrapers"
                value="28"
                percentage="28/35"
                label="currently running"
                icon={HiPlay}
                graphData={[22, 24, 25, 26, 28, 27, 30, 27, 28, 29, 28]}
                percentageColor="orange"
            />
            <Card
                title="Total Servers"
                value="12"
                percentage="98.5%"
                label="uptime rate"
                icon={HiServer}
                graphData={[10, 11, 11, 12, 11, 12, 12, 12, 11, 12, 12]}
                percentageColor="green"
            />
            <Card
                title="Total Sources"
                value="156"
                percentage="+8.3%"
                label="new this week"
                icon={HiGlobeAlt}
                graphData={[142, 145, 148, 150, 152, 153, 154, 155, 154, 156, 156]}
                percentageColor="green"
            />
        </div>
    );
};

// Mini Graph Component using Recharts
const MiniGraph = ({ data }) => {
    const chartData = data.map((value, index) => ({ value }));

    return (
        <ResponsiveContainer width="100%" height={48}>
            <AreaChart data={chartData}>
                <defs>
                    <linearGradient id="miniGraphGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF6B00" stopOpacity={0.5}/>
                        <stop offset="100%" stopColor="#FF6B00" stopOpacity={0.05}/>
                    </linearGradient>
                </defs>
                <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#FF6B00" 
                    strokeWidth={2}
                    fill="url(#miniGraphGradient)"
                    fillOpacity={1}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};

// Updated Card Component
const Card = ({ title, value, percentage, label, icon: Icon, graphData, percentageColor = 'primary' }) => {
    const colorClasses = {
        green: 'text-emerald-600',
        orange: 'text-[var(--primary)]',
        red: 'text-red-600',
        primary: 'text-[var(--primary)]'
    };

    return (
        <div className="card flex flex-col justify-between h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden border border-[var(--border)]">
            {/* Subtle gradient overlay */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-50 to-transparent rounded-full -translate-y-12 translate-x-12 opacity-60 pointer-events-none"></div>
            
            <div className="flex items-start justify-between mb-4 relative z-10">
                <div>
                    <div className="text-[var(--text-secondary)] text-[11px] font-bold mb-2.5 uppercase tracking-wider leading-tight">
                        {title}
                    </div>
                    <div className="text-[28px] font-bold text-[var(--text-main)] leading-none">{value}</div>
                </div>
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-[var(--primary)] shadow-sm">
                    <Icon className="w-5 h-5" />
                </div>
            </div>

            <div className="mt-auto relative z-10">
                <MiniGraph data={graphData} />
                <div className="text-sm mt-3 flex items-baseline gap-2">
                    <span className={`font-bold text-[15px] ${colorClasses[percentageColor]}`}>{percentage}</span>
                    <span className="text-[12px] text-[var(--text-secondary)]">{label}</span>
                </div>
            </div>
        </div>
    );
};

export default SummaryCards;
