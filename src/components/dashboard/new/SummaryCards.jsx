import React from 'react';
import { ArrowRight, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { HiDatabase, HiPlay, HiServer, HiGlobeAlt, HiCheckCircle, HiChartBar } from 'react-icons/hi';
import { MdSpeed } from 'react-icons/md';

const SummaryCard = ({ title, value, subtext, change, changeLabel, footer, onClick, icon: Icon, isClickable = true }) => {
    const isNegative = change < 0;
    const isPositive = change > 0;

    return (
        <div className="group relative h-full">
            <div className="card flex flex-col justify-between h-full relative overflow-hidden hover:shadow-md transition-all duration-300 border border-[var(--border)] hover:border-orange-200">
                {/* Subtle gradient background */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-orange-50 to-transparent rounded-full -translate-y-12 translate-x-12 opacity-40"></div>
                
                <div className="relative z-10">
                    {/* Header with icon */}
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                            <h3 className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-0.5 leading-tight">
                                {title}
                            </h3>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center text-[var(--primary)] shadow-sm">
                            <Icon className="w-[18px] h-[18px]" />
                        </div>
                    </div>

                    {/* Value and change indicator */}
                    <div className="flex items-end gap-2 mb-2.5">
                        <span className="text-[26px] font-bold text-[var(--text-main)] leading-none tracking-tight">{value}</span>
                        {change !== 0 && (
                            <div className={`flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[10px] font-bold mb-0.5 ${
                                isNegative 
                                    ? 'bg-red-50 text-red-600' 
                                    : 'bg-emerald-50 text-emerald-600'
                            }`}>
                                {isPositive ? <TrendingUp size={12} strokeWidth={2.5} /> : <TrendingDown size={12} strokeWidth={2.5} />}
                                <span>{Math.abs(change)}%</span>
                            </div>
                        )}
                    </div>

                    <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{changeLabel}</p>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-3.5 border-t border-[var(--border)] relative z-10">
                    <p className="text-[11px] text-[var(--text-main)] font-medium mb-2.5 leading-relaxed">{footer}</p>
                    {isClickable && (
                        <button
                            onClick={onClick}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors group/btn"
                        >
                            View Details 
                            <ArrowRight size={13} className="group-hover/btn:translate-x-0.5 transition-transform" strokeWidth={2.5} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

const SummaryCards = ({ data, onViewDetails }) => {
    const { overview } = data;

    const cards = [
        {
            id: 'records',
            title: 'RECORDS',
            value: overview.records.current.toLocaleString(),
            change: overview.records.change,
            changeLabel: `vs avg: ${overview.records.avg.toLocaleString()}`,
            footer: `New scrapers: +${overview.records.new.toLocaleString()} records`,
            icon: HiDatabase
        },
        {
            id: 'scrapers',
            title: 'SCRAPERS ACTIVE',
            value: `${overview.scrapers.current}/${overview.scrapers.total}`,
            change: overview.scrapers.change,
            changeLabel: `vs avg: ${overview.scrapers.avg}/${overview.scrapers.total}`,
            footer: `New: ${overview.scrapers.new} scrapers (in testing)`,
            icon: HiPlay
        },
        {
            id: 'runs',
            title: 'RUNS',
            value: `${overview.runs.current}/${overview.runs.total}`,
            change: overview.runs.change,
            changeLabel: `Expected: ${overview.runs.total} total`,
            footer: `New scrapers: ${overview.runs.new} runs`,
            icon: HiChartBar
        },
        {
            id: 'servers',
            title: 'SERVERS',
            value: `${overview.servers.current}/${overview.servers.total}`,
            change: overview.servers.change,
            changeLabel: `vs avg: ${overview.servers.avg}/${overview.servers.total}`,
            footer: `New: ${overview.servers.new} server added`,
            icon: HiServer
        },
        {
            id: 'sources',
            title: 'SOURCES',
            value: `${overview.sources.current}/${overview.sources.total}`,
            change: overview.sources.change,
            changeLabel: `Reachable sources`,
            footer: `New: ${overview.sources.new} sources being tested`,
            icon: HiGlobeAlt
        },
        {
            id: 'completeness',
            title: 'COMPLETENESS',
            value: `${overview.completeness.current}%`,
            change: overview.completeness.change,
            changeLabel: `vs avg: ${overview.completeness.avg}%`,
            footer: `New scrapers: ${overview.completeness.new}%`,
            icon: HiCheckCircle
        },
        {
            id: 'accuracy',
            title: 'ACCURACY',
            value: `${overview.accuracy.current}%`,
            change: overview.accuracy.change,
            changeLabel: `vs avg: ${overview.accuracy.avg}%`,
            footer: `New scrapers: ${overview.accuracy.new}%`,
            icon: MdSpeed
        },
        {
            id: 'incidents',
            title: 'INCIDENTS',
            value: '12',
            change: -8,
            changeLabel: `3 open, 9 resolved`,
            footer: `Last incident: 2 hours ago`,
            icon: AlertTriangle
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {cards.map((card) => (
                <SummaryCard
                    key={card.id}
                    title={card.title}
                    value={card.value}
                    change={card.change}
                    changeLabel={card.changeLabel}
                    footer={card.footer}
                    icon={card.icon}
                    onClick={() => onViewDetails(card.id)}
                />
            ))}
        </div>
    );
};

export default SummaryCards;
