import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, AlertTriangle, AlertCircle, ArrowRight, Bell, UserPlus, Eye } from 'lucide-react';

const MOCK_INCIDENTS = [
    { id: 'INC-2025-0012', sev: 'Critical', type: 'Repeated Failure', comp: 'Scraper: Court Cases MX', collection: 'BL_cases', env: 'Production', detected: '2h ago', lastSeen: '5m ago', assignedTo: 'John Doe', impact: 'No data 4 hours', status: 'Investigating' },
    { id: 'INC-2025-0011', sev: 'Warning', type: 'Volume Anomaly', comp: 'Destination: db_main.orders', collection: 'BL_main_orders', env: 'Production', detected: '10h ago', lastSeen: '5m ago', assignedTo: null, impact: '70% drop vs baseline', status: 'Open' },
    { id: 'INC-2025-0010', sev: 'Critical', type: 'Source Blocked', comp: 'Source: amazon.com', collection: 'BL_products', env: 'Production', detected: '15h ago', lastSeen: '1h ago', assignedTo: 'Maria', impact: '403 Forbidden', status: 'Waiting' },
    { id: 'INC-2025-0009', sev: 'Warning', type: 'Data Quality Drop', comp: 'Scraper: Ebay Listings', collection: 'BL_listings', env: 'Production', detected: '1d ago', lastSeen: '2h ago', assignedTo: null, impact: 'Quality < 90%', status: 'Snoozed' },
];

const SeverityBadge = ({ sev }) => {
    return (
        <span className={`badge ${sev === 'Critical' ? 'badge-danger' : 'badge-warning'}`}>
            {sev === 'Critical' ? 'Critical' : 'Warning'}
        </span>
    );
};

const StatusBadge = ({ status }) => {
    const config = {
        'Open': { color: 'bg-red-50 text-red-700 border-red-200', icon: '🔴', meaning: 'New, not assigned' },
        'Investigating': { color: 'bg-blue-50 text-blue-700 border-blue-200', icon: '🔵', meaning: 'Assigned, in progress' },
        'Waiting': { color: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: '🟡', meaning: 'External dependency' },
        'Resolved': { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: '✅', meaning: 'Fixed (auto-closes after 24h)' },
        'Snoozed': { color: 'bg-slate-50 text-slate-700 border-slate-200', icon: '⏸️', meaning: 'Muted temporarily' },
    };
    
    const { color, icon } = config[status] || config['Open'];
    
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${color}`}>
            <span>{icon}</span>
            {status}
        </span>
    );
};

const AssignmentDropdown = ({ incidentId, currentAssignee, onAssign }) => {
    const [isOpen, setIsOpen] = useState(false);
    const teamMembers = ['John Doe', 'Maria', 'Alex Chen', 'Sarah Kim'];

    return (
        <div className="relative">
            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(!isOpen);
                }}
                className="text-xs text-[var(--primary)] hover:underline font-medium"
            >
                Assign
            </button>
            {isOpen && (
                <>
                    <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <div className="absolute right-0 top-full mt-1 bg-white border border-[var(--border)] rounded-lg shadow-lg z-20 min-w-[150px]">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onAssign(incidentId, 'Me');
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-slate-50 font-medium text-[var(--primary)] border-b border-[var(--border)]"
                        >
                            Assign to me
                        </button>
                        {teamMembers.map(member => (
                            <button
                                key={member}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onAssign(incidentId, member);
                                    setIsOpen(false);
                                }}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-slate-50"
                            >
                                {member}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

const EnvBadge = ({ env }) => (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${env === 'Production' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
        {env === 'Production' ? 'PROD' : 'TEST'}
    </span>
);

const IncidentList = () => {
    const navigate = useNavigate();
    const [incidents, setIncidents] = useState(MOCK_INCIDENTS);

    const handleAssign = (incidentId, assignee) => {
        setIncidents(incidents.map(inc => 
            inc.id === incidentId 
                ? { ...inc, assignedTo: assignee, status: 'Investigating' }
                : inc
        ));
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Incidents</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Active problems across scrapers, sources, and destinations</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Open Incidents" value="12" icon={AlertTriangle} color="text-[var(--danger)]" />
                <MetricCard title="Critical" value="3" icon={AlertCircle} color="text-[var(--danger)]" />
                <MetricCard title="Warnings" value="9" icon={AlertTriangle} color="text-[var(--warning)]" />
                <MetricCard title="Affected Scrapers" value="2" icon={Bell} color="text-[var(--text-secondary)]" />
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search by scraper, source, or issue type..."
                        className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                    />
                </div>
                <div className="flex gap-2">
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Severity</option>
                        <option>Critical</option>
                        <option>Warning</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Issue Types</option>
                        <option>Repeated Failure</option>
                        <option>Volume Anomaly</option>
                        <option>Data Quality Drop</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Environments</option>
                        <option>Production</option>
                        <option>Testing</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Severity</th>
                                <th>Issue Type</th>
                                <th>Affected Component</th>
                                <th style={{ width: '120px' }}>Collection</th>
                                <th>Env</th>
                                <th>Detected</th>
                                <th>Last Seen</th>
                                <th style={{ width: '100px' }}>Assigned To</th>
                                <th>Business Impact</th>
                                <th>Status</th>
                                <th style={{ width: '120px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {incidents.map(inc => (
                                <tr
                                    key={inc.id}
                                    className="group transition-colors hover:bg-orange-50/30"
                                >
                                    <td><SeverityBadge sev={inc.sev} /></td>
                                    <td className="font-medium text-[var(--text-main)]">{inc.type}</td>
                                    <td className="text-[var(--text-secondary)]">{inc.comp}</td>
                                    <td className="font-mono text-xs text-[var(--text-secondary)]">{inc.collection}</td>
                                    <td><EnvBadge env={inc.env} /></td>
                                    <td className="text-[var(--text-secondary)]">{inc.detected}</td>
                                    <td className="text-[var(--text-secondary)]">{inc.lastSeen}</td>
                                    <td>
                                        {inc.assignedTo ? (
                                            <span className="text-sm font-medium text-[var(--text-main)]">{inc.assignedTo}</span>
                                        ) : (
                                            <span className="text-sm text-[var(--text-muted)]">Unassigned</span>
                                        )}
                                    </td>
                                    <td className="text-[var(--text-secondary)]">{inc.impact}</td>
                                    <td><StatusBadge status={inc.status} /></td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/incidents/${inc.id}`);
                                                }}
                                                className="text-xs text-[var(--primary)] hover:underline font-medium"
                                            >
                                                View
                                            </button>
                                            {!inc.assignedTo && (
                                                <>
                                                    <span className="text-[var(--text-muted)]">|</span>
                                                    <AssignmentDropdown 
                                                        incidentId={inc.id}
                                                        currentAssignee={inc.assignedTo}
                                                        onAssign={handleAssign}
                                                    />
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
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

export default IncidentList;
