import React, { useState } from 'react';
import { X, Play, Info } from 'lucide-react';

const AddScraperForm = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        project: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        onClose();
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full">
                {/* Header */}
                <div className="bg-white border-b border-[var(--border)] px-6 py-4 flex items-center justify-between rounded-t-2xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                            <Play className="text-[var(--primary)]" size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-[var(--text-main)]">Add New Scraper</h2>
                            <p className="text-sm text-[var(--text-secondary)]">Create a new web scraper</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-[var(--text-secondary)]"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-5">
                        {/* Info Alert */}
                        <div className="card bg-blue-50 border-blue-200 p-4">
                            <div className="flex items-start gap-3">
                                <Info size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-sm text-[var(--text-main)] mb-1">Quick Setup</h4>
                                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                                        Provide basic information to create your scraper. You can configure advanced settings later.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Scraper Name */}
                        <div>
                            <label className="text-sm font-semibold text-[var(--text-main)] mb-2 block">
                                Scraper Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g., Amazon Products Scraper"
                                required
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                            />
                            <p className="text-xs text-[var(--text-muted)] mt-1.5">
                                Choose a descriptive name for your scraper
                            </p>
                        </div>

                        {/* Project Selection */}
                        <div>
                            <label className="text-sm font-semibold text-[var(--text-main)] mb-2 block">
                                Select Project <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="project"
                                value={formData.project}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                            >
                                <option value="">Choose a project...</option>
                                <option value="ecommerce">E-commerce Data Collection</option>
                                <option value="realstate">Real Estate Listings</option>
                                <option value="news">News & Media Monitoring</option>
                                <option value="social">Social Media Analytics</option>
                                <option value="research">Market Research</option>
                                <option value="competitor">Competitor Analysis</option>
                                <option value="other">Other</option>
                            </select>
                            <p className="text-xs text-[var(--text-muted)] mt-1.5">
                                Assign this scraper to a project for better organization
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-white border-t border-[var(--border)] px-6 py-4 flex items-center justify-end gap-3 rounded-b-2xl">
                        <button 
                            type="button"
                            onClick={onClose} 
                            className="btn btn-outline"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="btn btn-primary gap-2"
                        >
                            <Play size={16} />
                            Create Scraper
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddScraperForm;
