import React, { useState } from 'react';
import { X, Globe, Info, AlertCircle, Plus, Trash2 } from 'lucide-react';

const AddSourceForm = ({ isOpen, onClose }) => {
    const [urls, setUrls] = useState(['']);
    const [sourceType, setSourceType] = useState('website');

    const addUrlField = () => {
        setUrls([...urls, '']);
    };

    const removeUrlField = (index) => {
        setUrls(urls.filter((_, i) => i !== index));
    };

    const updateUrl = (index, value) => {
        const newUrls = [...urls];
        newUrls[index] = value;
        setUrls(newUrls);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between rounded-t-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                            <Globe className="text-blue-600" size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-[var(--text-main)]">Add New Source</h2>
                            <p className="text-sm text-[var(--text-secondary)]">Configure a website or API to scrape</p>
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
                    {/* Source Type Selection */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-[var(--text-main)] flex items-center gap-2">
                            Source Type
                            <Info size={14} className="text-[var(--text-muted)]" />
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => setSourceType('website')}
                                className={`p-4 rounded-xl border-2 text-left transition-all ${
                                    sourceType === 'website'
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-[var(--border)] bg-white hover:border-blue-300'
                                }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-white border border-blue-200 flex items-center justify-center">
                                        <Globe size={16} className="text-blue-600" />
                                    </div>
                                    <div className="font-semibold text-sm text-[var(--text-main)]">Website</div>
                                </div>
                                <p className="text-xs text-[var(--text-secondary)]">
                                    HTML pages with structured content
                                </p>
                            </button>
                            <button
                                onClick={() => setSourceType('api')}
                                className={`p-4 rounded-xl border-2 text-left transition-all ${
                                    sourceType === 'api'
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-[var(--border)] bg-white hover:border-blue-300'
                                }`}
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-white border border-blue-200 flex items-center justify-center">
                                        <Globe size={16} className="text-blue-600" />
                                    </div>
                                    <div className="font-semibold text-sm text-[var(--text-main)]">API</div>
                                </div>
                                <p className="text-xs text-[var(--text-secondary)]">
                                    REST API or JSON endpoints
                                </p>
                            </button>
                        </div>
                    </div>

                    {/* Basic Information */}
                    <div className="card p-4 space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                                <Globe size={16} className="text-blue-600" />
                            </div>
                            <h3 className="font-semibold text-[var(--text-main)]">Basic Information</h3>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Source Name / Label <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., Amazon Products, Court Cases API"
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                            />
                            <p className="text-xs text-[var(--text-secondary)] mt-2">
                                A friendly name to identify this source across the platform
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Domain / Base URL <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., amazon.com or https://api.example.com"
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                            />
                            <p className="text-xs text-[var(--text-secondary)] mt-2">
                                The main domain or base URL we'll be monitoring
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Description (Optional)
                            </label>
                            <textarea
                                placeholder="Describe what this source contains, any special notes..."
                                rows={3}
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all resize-none"
                            />
                        </div>
                    </div>

                    {/* Source URLs/Patterns */}
                    <div className="card p-4 space-y-4">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                                    <Globe size={16} className="text-green-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[var(--text-main)]">URL Patterns</h3>
                                    <p className="text-xs text-[var(--text-secondary)]">
                                        Specific URLs or patterns to scrape
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={addUrlField}
                                className="btn btn-sm btn-secondary gap-1.5"
                            >
                                <Plus size={14} />
                                Add URL
                            </button>
                        </div>

                        <div className="space-y-3">
                            {urls.map((url, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={url}
                                        onChange={(e) => updateUrl(index, e.target.value)}
                                        placeholder={`https://example.com/products${index > 0 ? `/${index + 1}` : ''}`}
                                        className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                    {urls.length > 1 && (
                                        <button
                                            onClick={() => removeUrlField(index)}
                                            className="p-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        <p className="text-xs text-[var(--text-secondary)]">
                            💡 Tip: You can use wildcards like https://example.com/products/* to match multiple pages
                        </p>
                    </div>

                    {/* Expected Coverage & Monitoring */}
                    <div className="card p-4 space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
                                <AlertCircle size={16} className="text-purple-600" />
                            </div>
                            <h3 className="font-semibold text-[var(--text-main)]">Coverage & Monitoring</h3>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Expected Pages/Items
                            </label>
                            <input
                                type="number"
                                placeholder="e.g., 1000"
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                            />
                            <p className="text-xs text-[var(--text-secondary)] mt-2">
                                Approximate number of pages or items we expect to find (used to calculate coverage rate)
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Check Frequency
                            </label>
                            <select className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all">
                                <option>Every scraper run</option>
                                <option>Every hour</option>
                                <option>Every 6 hours</option>
                                <option>Daily</option>
                            </select>
                            <p className="text-xs text-[var(--text-secondary)] mt-2">
                                How often to check if the source is accessible and its structure hasn't changed
                            </p>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Alert on Issues
                            </label>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-[var(--text-main)]">
                                    <input type="checkbox" defaultChecked className="rounded border-[var(--border)]" />
                                    Alert when source is blocked (403, 429)
                                </label>
                                <label className="flex items-center gap-2 text-sm text-[var(--text-main)]">
                                    <input type="checkbox" defaultChecked className="rounded border-[var(--border)]" />
                                    Alert when source returns errors (500, 503)
                                </label>
                                <label className="flex items-center gap-2 text-sm text-[var(--text-main)]">
                                    <input type="checkbox" defaultChecked className="rounded border-[var(--border)]" />
                                    Alert when structure changes detected
                                </label>
                                <label className="flex items-center gap-2 text-sm text-[var(--text-main)]">
                                    <input type="checkbox" className="rounded border-[var(--border)]" />
                                    Alert when response time is slow (&gt; 3s)
                                </label>
                                <label className="flex items-center gap-2 text-sm text-[var(--text-main)]">
                                    <input type="checkbox" className="rounded border-[var(--border)]" />
                                    Alert when coverage drops below 80%
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Tags & Organization */}
                    <div className="card p-4 space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                                <Info size={16} className="text-orange-600" />
                            </div>
                            <h3 className="font-semibold text-[var(--text-main)]">Tags & Organization</h3>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">
                                Tags (Optional)
                            </label>
                            <input
                                type="text"
                                placeholder="e.g., court, marketplace, government"
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                            />
                            <p className="text-xs text-[var(--text-secondary)] mt-2">
                                Comma-separated tags to help organize and filter sources
                            </p>
                        </div>
                    </div>

                    {/* Info Notice */}
                    <div className="card bg-blue-50 border-blue-200 p-4">
                        <div className="flex items-start gap-3">
                            <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-semibold text-sm text-[var(--text-main)] mb-1">How Source Monitoring Works</h4>
                                <ul className="text-xs text-[var(--text-secondary)] space-y-1">
                                    <li>• We'll regularly check if the source is accessible and responding correctly</li>
                                    <li>• Monitor for HTTP status changes (blocks, errors, maintenance)</li>
                                    <li>• Detect when page structure changes (affecting scrapers)</li>
                                    <li>• Calculate coverage rate based on expected vs actual pages found</li>
                                    <li>• Alert you when issues are detected so you can fix scrapers quickly</li>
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
                        <Globe size={16} />
                        Create Source
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddSourceForm;
