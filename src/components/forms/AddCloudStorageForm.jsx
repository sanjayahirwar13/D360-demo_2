import React, { useState } from 'react';
import { X, Cloud, Upload, Info, Lock, AlertCircle, Key } from 'lucide-react';

const AddCloudStorageForm = ({ isOpen, onClose }) => {
    const [selectedProvider, setSelectedProvider] = useState('aws');
    const [authMethod, setAuthMethod] = useState('credentials');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between rounded-t-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                            <Cloud className="text-blue-600" size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-[var(--text-main)]">Add Cloud Storage</h2>
                            <p className="text-sm text-[var(--text-secondary)]">Connect your cloud provider to sync files</p>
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
                    {/* Provider Selection */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-[var(--text-main)] flex items-center gap-2">
                            Cloud Provider
                            <Info size={14} className="text-[var(--text-muted)]" />
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => setSelectedProvider('aws')}
                                className={`p-4 rounded-xl border-2 text-left transition-all ${
                                    selectedProvider === 'aws'
                                        ? 'border-orange-500 bg-orange-50'
                                        : 'border-[var(--border)] bg-white hover:border-orange-300'
                                }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-white border border-orange-200 flex items-center justify-center">
                                        <Cloud size={16} className="text-orange-600" />
                                    </div>
                                    <div className="font-semibold text-sm text-[var(--text-main)]">AWS S3</div>
                                </div>
                                <p className="text-xs text-[var(--text-secondary)]">
                                    Amazon Simple Storage Service
                                </p>
                            </button>
                            <button
                                onClick={() => setSelectedProvider('gcp')}
                                className={`p-4 rounded-xl border-2 text-left transition-all ${
                                    selectedProvider === 'gcp'
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-[var(--border)] bg-white hover:border-blue-300'
                                }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-white border border-blue-200 flex items-center justify-center">
                                        <Cloud size={16} className="text-blue-600" />
                                    </div>
                                    <div className="font-semibold text-sm text-[var(--text-main)]">Google Cloud Storage</div>
                                </div>
                                <p className="text-xs text-[var(--text-secondary)]">
                                    Google Cloud Platform Storage
                                </p>
                            </button>
                        </div>
                    </div>

                    {/* AWS S3 Configuration */}
                    {selectedProvider === 'aws' && (
                        <>
                            {/* AWS Credentials Info */}
                            <div className="card bg-blue-50 border-blue-200 p-4">
                                <div className="flex items-start gap-3">
                                    <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="font-semibold text-sm text-[var(--text-main)] mb-1">AWS Credentials Required</h4>
                                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                                            Enter your AWS Access Keys to connect to your S3 buckets. These credentials will be securely stored and used only for accessing your data.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Service Account Key */}
                            <div className="card p-4 space-y-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                                        <Key size={16} className="text-orange-600" />
                                    </div>
                                    <h3 className="font-semibold text-[var(--text-main)]">Service Account Key (JSON)</h3>
                                </div>

                                <div className="border-2 border-dashed border-[var(--border)] rounded-xl p-8 text-center hover:border-[var(--primary)] transition-all cursor-pointer">
                                    <Upload size={32} className="text-[var(--text-muted)] mx-auto mb-3" />
                                    <div className="text-sm font-medium text-[var(--text-main)] mb-1">
                                        Click to upload JSON key
                                    </div>
                                    <div className="text-xs text-[var(--text-secondary)]">
                                        or drag and drop file here
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 my-4">
                                    <div className="flex-1 h-px bg-[var(--border)]"></div>
                                    <span className="text-xs text-[var(--text-muted)]">OR</span>
                                    <div className="flex-1 h-px bg-[var(--border)]"></div>
                                </div>

                                <button className="w-full text-sm text-[var(--primary)] hover:text-[var(--primary)]/80 font-medium transition-colors">
                                    Having trouble listing buckets? Enter manually
                                </button>
                            </div>

                            {/* AWS Credentials Fields */}
                            <div className="card p-4 space-y-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                                        <Cloud size={16} className="text-orange-600" />
                                    </div>
                                    <h3 className="font-semibold text-[var(--text-main)]">AWS Credentials</h3>
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        AWS Access Key ID <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="AKIA..."
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all font-mono"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        AWS Secret Access Key <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="Enter your secret access key"
                                        className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                        AWS Region <span className="text-red-500">*</span>
                                    </label>
                                    <select className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all">
                                        <option>US East (N. Virginia)</option>
                                        <option>US West (Oregon)</option>
                                        <option>EU (Ireland)</option>
                                        <option>Asia Pacific (Singapore)</option>
                                        <option>Asia Pacific (Tokyo)</option>
                                    </select>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Google Cloud Storage Configuration */}
                    {selectedProvider === 'gcp' && (
                        <>
                            <div className="card bg-blue-50 border-blue-200 p-4">
                                <div className="flex items-start gap-3">
                                    <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="font-semibold text-sm text-[var(--text-main)] mb-1">Google Cloud Credentials Required</h4>
                                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                                            Upload your Service Account JSON key file to connect to Google Cloud Storage buckets.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="card p-4 space-y-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                        <Key size={16} className="text-blue-600" />
                                    </div>
                                    <h3 className="font-semibold text-[var(--text-main)]">Service Account Key</h3>
                                </div>

                                <div className="border-2 border-dashed border-[var(--border)] rounded-xl p-8 text-center hover:border-blue-500 transition-all cursor-pointer">
                                    <Upload size={32} className="text-[var(--text-muted)] mx-auto mb-3" />
                                    <div className="text-sm font-medium text-[var(--text-main)] mb-1">
                                        Click to upload JSON key
                                    </div>
                                    <div className="text-xs text-[var(--text-secondary)]">
                                        or drag and drop file here
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Security Notice */}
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
                        Next: Select Buckets
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddCloudStorageForm;