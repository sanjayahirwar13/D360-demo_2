import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Database, Activity, HardDrive, RefreshCw, Search, Eye, MoreVertical, Download, Settings } from 'lucide-react';

const DatabaseDashboard = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const MOCK_COLLECTIONS = [
        { name: 'Judicial_Nuevo_Leon_Copy030223NoBorrar', documents: 45234567, size: '45.2 GB', lastUpdate: '2h ago', status: 'Healthy' },
        { name: 'scraper_tracker', documents: 12450, size: '2.4 MB', lastUpdate: '5m ago', status: 'Healthy' },
        { name: 'Estrados_SAT_Back160823', documents: 8934521, size: '12.8 GB', lastUpdate: '1d ago', status: 'Warning' },
        { name: 'Tribunal_Laboral_Federal', documents: 23456789, size: '28.5 GB', lastUpdate: '4h ago', status: 'Healthy' },
        { name: 'Judicial_Nuevo_Leon_Backup160523', documents: 34567890, size: '38.9 GB', lastUpdate: '3d ago', status: 'Healthy' },
    ];

    const filteredCollections = MOCK_COLLECTIONS.filter(col => 
        col.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/dataflow" className="p-2 hover:bg-slate-100 rounded-full text-secondary transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-bold text-main">db_main (Crudo)</h1>
                            <span className="badge badge-success">Online</span>
                        </div>
                        <div className="text-sm text-secondary flex items-center gap-3">
                            <span>mongodb://172.31.19.83:27017</span>
                            <span>•</span>
                            <span>Last updated: 5m ago</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-outline gap-2">
                        <Settings size={16} />
                        Configure
                    </button>
                    <button className="btn btn-primary gap-2">
                        <RefreshCw size={16} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <MetricCard 
                    title="Collections" 
                    value="138" 
                    icon={Database}
                    color="text-[var(--primary)]"
                    bgColor="bg-[var(--primary-light)]"
                />
                <MetricCard 
                    title="Total Documents" 
                    value="166.6M" 
                    sub="166,614,437 docs"
                    icon={Activity}
                    color="text-emerald-600"
                    bgColor="bg-emerald-50"
                />
                <MetricCard 
                    title="Storage Size" 
                    value="199.94 GB" 
                    sub="Database storage"
                    icon={HardDrive}
                    color="text-purple-600"
                    bgColor="bg-purple-50"
                />
                <MetricCard 
                    title="Databases" 
                    value="29" 
                    sub="Available databases"
                    icon={Database}
                    color="text-blue-600"
                    bgColor="bg-blue-50"
                />
            </div>

            {/* Instance Details Card */}
            <div className="card">
                <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                    <Database size={18} className="text-[var(--text-muted)]" />
                    Instance Details
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <DetailItem label="Instance Name" value="AUX DB" />
                    <DetailItem label="Host Address" value="172.31.19.83:27017" />
                    <DetailItem label="Username" value="main-user" />
                    <DetailItem label="Total Documents" value="433,679,529" />
                </div>
            </div>

            {/* Collections List */}
            <div className="card p-0 overflow-hidden">
                <div className="p-6 border-b border-[var(--border)]">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="font-bold text-main">Collections</h3>
                            <div className="text-sm text-secondary">Browse and manage database collections</div>
                        </div>
                        <span className="text-sm font-medium text-[var(--text-secondary)]">
                            {filteredCollections.length} collections
                        </span>
                    </div>
                    
                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search collections..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-slate-50 w-full text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                        />
                    </div>
                </div>

                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Collection Name</th>
                                <th>Documents</th>
                                <th>Size</th>
                                <th>Last Update</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCollections.map((col, i) => (
                                <tr
                                    key={i}
                                    className="group transition-colors hover:bg-orange-50/30 cursor-pointer"
                                    onClick={() => navigate(`/dataflow/database/${id}/documents`)}
                                >
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-[var(--primary-light)] flex items-center justify-center text-[var(--primary)]">
                                                <Database size={16} />
                                            </div>
                                            <div>
                                                <div className="font-medium text-[var(--text-main)]">{col.name}</div>
                                                <div className="text-xs text-[var(--text-muted)]">MongoDB Collection</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="font-medium font-['Outfit']">
                                            {col.documents.toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="text-[var(--text-secondary)]">{col.size}</td>
                                    <td className="text-[var(--text-secondary)]">{col.lastUpdate}</td>
                                    <td>
                                        <StatusBadge status={col.status} />
                                    </td>
                                    <td className="text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/dataflow/database/${id}/documents`);
                                                }}
                                                className="btn btn-sm btn-secondary gap-1.5"
                                            >
                                                <Eye size={14} />
                                                View Docs
                                            </button>
                                            <button
                                                onClick={(e) => e.stopPropagation()}
                                                className="btn btn-sm btn-outline gap-1.5"
                                            >
                                                <Download size={14} />
                                                Export
                                            </button>
                                            <button
                                                onClick={(e) => e.stopPropagation()}
                                                className="p-2 text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-orange-50 rounded-lg transition-all"
                                            >
                                                <MoreVertical size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {filteredCollections.length === 0 && (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                            <Database size={32} className="text-[var(--text-muted)]" />
                        </div>
                        <h3 className="font-bold text-main mb-2">No collections found</h3>
                        <p className="text-sm text-secondary">Try adjusting your search query</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, sub, icon: Icon, color, bgColor }) => (
    <div className="card p-4 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center ${color}`}>
            <Icon size={24} />
        </div>
        <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-muted uppercase mb-1">{title}</div>
            <div className="text-2xl font-bold text-main mb-0.5">{value}</div>
            {sub && <div className="text-xs text-secondary truncate">{sub}</div>}
        </div>
    </div>
);

const DetailItem = ({ label, value }) => (
    <div>
        <div className="text-xs font-medium text-muted uppercase mb-1">{label}</div>
        <div className="text-sm font-medium text-main truncate">{value}</div>
    </div>
);

const StatusBadge = ({ status }) => {
    const styles = {
        Healthy: 'badge-success',
        Warning: 'badge-warning',
        Critical: 'badge-danger',
    };
    return <span className={`badge ${styles[status]}`}>{status}</span>;
};

export default DatabaseDashboard;