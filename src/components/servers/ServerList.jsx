import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Server, Activity, ArrowRight, CheckCircle, AlertTriangle, XCircle, Plus, MoreVertical, Eye, RotateCw, StopCircle, Terminal, Users, Bell, X } from 'lucide-react';

const MOCK_SERVERS = [
    { 
        id: 1, 
        name: 'scrapyd-prod-1', 
        type: 'Scrapyd', 
        status: 'Healthy', 
        scrapers: 12, 
        cpu: 45, 
        ram: 62, 
        gpu: null, 
        storage: '2.4/120', 
        uptime: 99.8, 
        lastJob: 'Dec 5, 2025 14:30', 
        avgDur: '3m 12s', 
        errorRate: '0.5%' 
    },
    { 
        id: 2, 
        name: 'ssh-vm-au1', 
        type: 'SSH', 
        status: 'Degraded', 
        scrapers: 4, 
        cpu: 88, 
        ram: 91, 
        gpu: 15, 
        storage: '45/500', 
        uptime: 95.2, 
        lastJob: 'Dec 5, 2025 14:23', 
        avgDur: '8m 20s', 
        errorRate: '5.2%' 
    },
    { 
        id: 3, 
        name: 'scrapyd-prod-2', 
        type: 'Scrapyd', 
        status: 'Offline', 
        scrapers: 0, 
        cpu: null, 
        ram: null, 
        gpu: null, 
        storage: null, 
        uptime: 87.3, 
        lastJob: 'Dec 3, 2025 10:15', 
        avgDur: '-', 
        errorRate: '-' 
    },
    { 
        id: 4, 
        name: 'scrapyd-test-1', 
        type: 'Scrapyd', 
        status: 'Healthy', 
        scrapers: 5, 
        cpu: 35, 
        ram: 48, 
        gpu: null, 
        storage: '8/120', 
        uptime: 98.5, 
        lastJob: 'Dec 5, 2025 13:45', 
        avgDur: '2m 45s', 
        errorRate: '0.2%' 
    },
];

const StatusBadge = ({ status }) => {
    const config = {
        'Healthy': { dot: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50' },
        'Degraded': { dot: 'bg-amber-500', text: 'text-amber-700', bg: 'bg-amber-50' },
        'Offline': { dot: 'bg-red-500', text: 'text-red-700', bg: 'bg-red-50' },
    };
    const { dot, text, bg } = config[status];
    
    return (
        <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${dot}`}></div>
            <span className={`text-sm font-medium ${text}`}>{status}</span>
        </div>
    );
};

const AlertsModal = ({ server, onClose }) => {
    const [alerts, setAlerts] = useState({
        serverOffline: true,
        cpuThreshold: 90,
        ramThreshold: 85,
        storageThreshold: 80,
        uptimeThreshold: 95,
    });
    const [emails, setEmails] = useState(['email@example.com', 'another@example.com']);
    const [frequency, setFrequency] = useState('immediate');

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-[var(--bg-secondary)] rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-slate-800 text-white px-6 py-4 rounded-t-xl border-b border-slate-700">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold font-mono">Alert Settings - {server.name}</h2>
                        <button onClick={onClose} className="p-1 hover:bg-slate-700 rounded">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-6 bg-slate-800 text-slate-300 font-mono text-sm">
                    {/* Triggers Section */}
                    <div>
                        <div className="text-slate-400 mb-3">Send alerts when:</div>
                        <div className="space-y-3 pl-2">
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" checked={alerts.serverOffline} onChange={(e) => setAlerts({...alerts, serverOffline: e.target.checked})} className="w-4 h-4" />
                                <span>Server goes offline</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" checked={alerts.cpuThreshold > 0} onChange={(e) => setAlerts({...alerts, cpuThreshold: e.target.checked ? 90 : 0})} className="w-4 h-4" />
                                <span>CPU usage &gt; [{alerts.cpuThreshold}]%</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" checked={alerts.ramThreshold > 0} onChange={(e) => setAlerts({...alerts, ramThreshold: e.target.checked ? 85 : 0})} className="w-4 h-4" />
                                <span>RAM usage &gt; [{alerts.ramThreshold}]%</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" checked={alerts.storageThreshold > 0} onChange={(e) => setAlerts({...alerts, storageThreshold: e.target.checked ? 80 : 0})} className="w-4 h-4" />
                                <span>Storage &gt; [{alerts.storageThreshold}]%</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="checkbox" checked={alerts.uptimeThreshold > 0} onChange={(e) => setAlerts({...alerts, uptimeThreshold: e.target.checked ? 95 : 0})} className="w-4 h-4" />
                                <span>Uptime drops below [{alerts.uptimeThreshold}]%</span>
                            </label>
                        </div>
                    </div>

                    {/* Email Recipients */}
                    <div>
                        <div className="text-slate-400 mb-3">Notify:</div>
                        <div className="space-y-2 pl-2">
                            {emails.map((email, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-slate-900 px-3 py-2 rounded border border-slate-700">
                                    <span>[{email}]</span>
                                    <button className="text-red-400 hover:text-red-300">[Remove]</button>
                                </div>
                            ))}
                            <button className="text-blue-400 hover:text-blue-300">[+ Add Email]</button>
                        </div>
                    </div>

                    {/* Frequency */}
                    <div>
                        <div className="text-slate-400 mb-3">Notification frequency:</div>
                        <div className="space-y-2 pl-2">
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="radio" name="freq" value="immediate" checked={frequency === 'immediate'} onChange={(e) => setFrequency(e.target.value)} className="w-4 h-4" />
                                <span>( ) Immediate</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="radio" name="freq" value="15min" checked={frequency === '15min'} onChange={(e) => setFrequency(e.target.value)} className="w-4 h-4" />
                                <span>( ) Every 15 minutes while issue persists</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                                <input type="radio" name="freq" value="hourly" checked={frequency === 'hourly'} onChange={(e) => setFrequency(e.target.value)} className="w-4 h-4" />
                                <span>( ) Hourly digest</span>
                            </label>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-slate-700">
                        <button onClick={onClose} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded text-white">[Cancel]</button>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white">[Save Settings]</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ServerList = () => {
    const navigate = useNavigate();
    const [openDropdown, setOpenDropdown] = useState(null);
    const [alertsModalServer, setAlertsModalServer] = useState(null);

    const handleAction = (e, action, server) => {
        e.stopPropagation();
        setOpenDropdown(null);
        
        if (action === 'view') {
            navigate(`/servers/${server.id}`);
        } else if (action === 'alerts') {
            setAlertsModalServer(server);
        } else {
            console.log(`Action: ${action} for server: ${server.name}`);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-[var(--text-main)]">Servers</h1>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Monitor server infrastructure and health</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard title="Total Servers" value="4" icon={Server} color="text-[var(--primary)]" />
                <MetricCard title="Healthy" value="2" icon={CheckCircle} color="text-[var(--success)]" />
                <MetricCard title="Degraded" value="1" icon={AlertTriangle} color="text-[var(--warning)]" />
                <MetricCard title="Offline" value="1" icon={XCircle} color="text-[var(--danger)]" />
            </div>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                    <input
                        type="text"
                        placeholder="Search by server name or type..."
                        className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-full"
                    />
                </div>
                <div className="flex gap-2">
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Types</option>
                        <option>Scrapyd</option>
                        <option>SSH</option>
                        <option>Other</option>
                    </select>
                    <select className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                        <option>All Status</option>
                        <option>Healthy</option>
                        <option>Degraded</option>
                        <option>Offline</option>
                    </select>
                    <button className="btn btn-primary gap-2 shadow-sm hover:shadow-md transition-shadow">
                        <Plus size={18} /> Add Server
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b-2 border-[var(--border)]">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Server Name</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Type</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Attached Scrapers</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">CPU %</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">RAM %</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">GPU %</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Storage GB</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Uptime (30d)</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Last Job</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-[var(--text-main)] uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)] bg-white">
                            {MOCK_SERVERS.map(server => (
                                <tr
                                    key={server.id}
                                    className="group transition-colors hover:bg-orange-50/30"
                                >
                                    <td className="px-6 py-4 font-medium text-[var(--text-main)]">{server.name}</td>
                                    <td className="px-6 py-4 text-[var(--text-secondary)]">{server.type}</td>
                                    <td className="px-6 py-4"><StatusBadge status={server.status} /></td>
                                    <td className="px-6 py-4 text-[var(--text-secondary)]">{server.scrapers} scrapers</td>
                                    <td className="px-6 py-4">
                                        {server.cpu !== null ? (
                                            <div className="flex items-center gap-2">
                                                <span className={`font-medium ${server.cpu > 80 ? 'text-amber-600' : 'text-[var(--text-secondary)]'}`}>{server.cpu}%</span>
                                                {server.cpu > 80 && <AlertTriangle size={14} className="text-amber-500" />}
                                            </div>
                                        ) : (
                                            <span className="text-[var(--text-muted)]">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {server.ram !== null ? (
                                            <div className="flex items-center gap-2">
                                                <span className={`font-medium ${server.ram > 80 ? 'text-amber-600' : 'text-[var(--text-secondary)]'}`}>{server.ram}%</span>
                                                {server.ram > 80 && <AlertTriangle size={14} className="text-amber-500" />}
                                            </div>
                                        ) : (
                                            <span className="text-[var(--text-muted)]">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {server.gpu !== null ? (
                                            <span className="text-[var(--text-secondary)]">{server.gpu}%</span>
                                        ) : (
                                            <span className="text-[var(--text-muted)]">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {server.storage !== null ? (
                                            <span className="text-[var(--text-secondary)]">{server.storage}</span>
                                        ) : (
                                            <span className="text-[var(--text-muted)]">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`font-medium ${server.uptime < 95 ? 'text-amber-600' : 'text-[var(--text-secondary)]'}`}>{server.uptime}%</span>
                                            {server.uptime < 95 && <AlertTriangle size={14} className="text-amber-500" />}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[var(--text-secondary)] text-xs">{server.lastJob}</td>
                                    <td className="px-6 py-4 text-right relative">
                                        <div className="flex items-center justify-end gap-2">
                                            <button 
                                                onClick={(e) => handleAction(e, 'view', server)}
                                                className="p-2 text-[var(--primary)] hover:bg-orange-100 rounded-lg transition-all hover:scale-105"
                                                title="View Details"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setOpenDropdown(openDropdown === server.id ? null : server.id);
                                                }}
                                                className={`p-2 rounded-lg transition-all ${
                                                    openDropdown === server.id 
                                                        ? 'bg-orange-100 text-[var(--primary)]' 
                                                        : 'text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-orange-50'
                                                }`}
                                                title="More Actions"
                                            >
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                        
                                        {openDropdown === server.id && (
                                            <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 py-1.5 z-20 min-w-[220px] animate-in fade-in slide-in-from-top-2 duration-200">
                                                <button 
                                                    onClick={(e) => handleAction(e, 'view', server)} 
                                                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-orange-50 flex items-center gap-3 text-[var(--text-main)] font-medium transition-colors group"
                                                >
                                                    <Eye size={16} className="text-blue-600 group-hover:scale-110 transition-transform" /> 
                                                    <span>View Details</span>
                                                </button>
                                                <button 
                                                    onClick={(e) => handleAction(e, 'restart', server)} 
                                                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-orange-50 flex items-center gap-3 text-[var(--text-main)] font-medium transition-colors group"
                                                >
                                                    <RotateCw size={16} className="text-green-600 group-hover:scale-110 transition-transform" /> 
                                                    <span>Restart Server</span>
                                                </button>
                                                <button 
                                                    onClick={(e) => handleAction(e, 'stop', server)} 
                                                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-orange-50 flex items-center gap-3 text-[var(--text-main)] font-medium transition-colors group"
                                                >
                                                    <StopCircle size={16} className="text-rose-600 group-hover:scale-110 transition-transform" /> 
                                                    <span>Stop Server</span>
                                                </button>
                                                <button 
                                                    onClick={(e) => handleAction(e, 'ssh', server)} 
                                                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-orange-50 flex items-center gap-3 text-[var(--text-main)] font-medium transition-colors group"
                                                >
                                                    <Terminal size={16} className="text-purple-600 group-hover:scale-110 transition-transform" /> 
                                                    <span>SSH Login</span>
                                                </button>
                                                <button 
                                                    onClick={(e) => handleAction(e, 'reassign', server)} 
                                                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-orange-50 flex items-center gap-3 text-[var(--text-main)] font-medium transition-colors group"
                                                >
                                                    <Users size={16} className="text-indigo-600 group-hover:scale-110 transition-transform" /> 
                                                    <span>Reassign Scrapers</span>
                                                </button>
                                                <div className="border-t border-slate-200 my-1.5"></div>
                                                <button 
                                                    onClick={(e) => handleAction(e, 'alerts', server)} 
                                                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-orange-50 flex items-center gap-3 font-medium transition-colors group"
                                                >
                                                    <Bell size={16} className="text-[var(--primary)] group-hover:scale-110 transition-transform" /> 
                                                    <span className="text-[var(--primary)]">Configure Alerts</span>
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Alerts Modal */}
            {alertsModalServer && (
                <AlertsModal server={alertsModalServer} onClose={() => setAlertsModalServer(null)} />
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

export default ServerList;
