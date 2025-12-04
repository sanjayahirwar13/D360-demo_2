import React, { useState } from 'react';
import { X, Database, Info, Lock, AlertCircle } from 'lucide-react';

const AddDatabaseInstanceForm = ({ isOpen, onClose }) => {
    const [selectedType, setSelectedType] = useState('mongodb');
    const [connectionMethod, setConnectionMethod] = useState('manual');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between rounded-t-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[var(--primary-light)] flex items-center justify-center">
                            <Database className="text-[var(--primary)]" size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-[var(--text-main)]">Add Database Instance</h2>
                            <p className="text-sm text-[var(--text-secondary)]">Connect to a database for data monitoring</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-[var(--text-secondary)]"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Database Type Selection */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-[var(--text-main)] flex items-center gap-2">
                            Database Type
                            <Info size={14} className="text-[var(--text-muted)]" />
                        </label>
                        <div className="grid grid-cols-4 gap-3">
                            {['mongodb', 'postgresql', 'mysql', 'firebase', 'supabase'].map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setSelectedType(type)}
                                    className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                                        selectedType === type
                                            ? 'border-[var(--primary)] bg-[var(--primary-light)] text-[var(--primary)]'
                                            : 'border-[var(--border)] bg-white text-[var(--text-secondary)] hover:border-[var(--primary)]/30'
                                    }`}
                                >
                                    <Database size={16} className="mx-auto mb-1" />
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Connection Method (for MongoDB) */}
                    {selectedType === 'mongodb' && (
                        <div className="space-y-3">
                            <label className="text-sm font-semibold text-[var(--text-main)] flex items-center gap-2">
                                Connection Method
                                <Info size={14} className="text-[var(--text-muted)]" />
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setConnectionMethod('manual')}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                                        connectionMethod === 'manual'
                                            ? 'border-[var(--primary)] bg-[var(--primary-light)]'
                                            : 'border-[var(--border)] bg-white hover:border-[var(--primary)]/30'
                                    }`}
                                >
                                    <div className="font-medium text-sm text-[var(--text-main)] mb-1">Manual Fields</div>
                                    <div className="text-xs text-[var(--text-secondary)]">
                                        Fill in connection details individually for clear configuration
                                    </div>
                                </button>
                                <button
                                    onClick={() => setConnectionMethod('uri')}
                                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                                        connectionMethod === 'uri'
                                            ? 'border-[var(--primary)] bg-[var(--primary-light)]'
                                            : 'border-[var(--border)] bg-white hover:border-[var(--primary)]/30'
                                    }`}
                                >
                                    <div className="font-medium text-sm text-[var(--text-main)] mb-1">Connection URI</div>
                                    <div className="text-xs text-[var(--text-secondary)]">
                                        Paste a complete MongoDB connection string for quick setup
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Basic Information */}
                    <div className="card p-4 space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                                <Database size={16} className="text-[var(--text-secondary)]" />
                            </div>
                            <h3 className="font-semibold text-[var(--text-main)]">Basic Information</h3>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Instance Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Production Database"
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">Description</label>
                            <textarea
                                placeholder="Describe this database instance..."
                                rows={3}
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all resize-none"
                            />
                        </div>
                    </div>

                    {/* Connection Details */}
                    {connectionMethod === 'manual' ? (
                        <div className="card p-4 space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                    <Database size={16} className="text-blue-600" />
                                </div>
                                <h3 className="font-semibold text-[var(--text-main)]">
                                    {selectedType === 'mongodb' ? 'MongoDB' : 'PostgreSQL'} Connection Details
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        Host/IP Address <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="localhost or server.domain.com"
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        Port <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="27017"
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        Username <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="db_user"
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        Password <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                </div>
                            </div>

                            {selectedType === 'postgresql' && (
                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        Default Database Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Dashboard360_v8"
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                    <p className="text-xs text-[var(--text-secondary)] mt-2">
                                        This database is used for the initial connection and listing other databases.
                                    </p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="card p-4 space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                    <Database size={16} className="text-blue-600" />
                                </div>
                                <h3 className="font-semibold text-[var(--text-main)]">Connection URI</h3>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                    MongoDB Connection String <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="mongodb://username:password@host:port/database"
                                    className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all font-mono"
                                />
                                <p className="text-xs text-[var(--text-secondary)] mt-2">
                                    Paste your complete MongoDB connection string including credentials
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Security & Privacy Notice */}
                    <div className="card bg-yellow-50 border-yellow-200 p-4">
                        <div className="flex items-start gap-3">
                            <Lock size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
                            <div className="space-y-2">
                                <h4 className="font-semibold text-sm text-[var(--text-main)]">Security & Privacy</h4>
                                <ul className="text-xs text-[var(--text-secondary)] space-y-1">
                                    <li className="flex items-center gap-2">
                                        <AlertCircle size={12} className="text-yellow-600" />
                                        Credentials are encrypted and stored securely
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <AlertCircle size={12} className="text-yellow-600" />
                                        Only used for authorized database connections
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <AlertCircle size={12} className="text-yellow-600" />
                                        Read-only access recommended for scraping
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <AlertCircle size={12} className="text-yellow-600" />
                                        Use dedicated database users with minimal permissions
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white border-t border-[var(--border)] px-6 py-4 flex items-center justify-end gap-3 rounded-b-2xl">
                    <button onClick={onClose} className="btn btn-outline">
                        Cancel
                    </button>
                    <button className="btn btn-primary gap-2">
                        <Database size={16} />
                        Create Instance
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddDatabaseInstanceForm;