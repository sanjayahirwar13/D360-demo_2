import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Search, Filter, Download, X, ChevronLeft, ChevronRight, Eye, MoreVertical, Calendar, DollarSign, Star } from 'lucide-react';

const DatabaseDocuments = () => {
    const { id } = useParams();
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilters, setActiveFilters] = useState([]);
    const [showFilterModal, setShowFilterModal] = useState(false);

    // Generate more mock documents for pagination demo
    const generateMockDocuments = () => {
        const baseDocuments = [
            { title: "Sony WH-1000XM5 Wireless Noise Canceling Headphones", price: 348.00, rating: 4.5, status: "active" },
            { title: "Apple AirPods Pro (2nd Generation)", price: 239.99, rating: 4.7, status: "active" },
            { title: "Bose QuietComfort 45 Bluetooth Wireless Headphones", price: 279.00, rating: 4.6, status: "out_of_stock" },
            { title: "Sennheiser Momentum 4 Wireless Headphones", price: 299.95, rating: 4.4, status: "active" },
            { title: "Samsung Galaxy Buds2 Pro", price: 199.99, rating: 4.3, status: "active" },
            { title: "Beats Studio Pro", price: 349.99, rating: 4.2, status: "active" },
            { title: "Jabra Elite 85t", price: 229.99, rating: 4.4, status: "discontinued" },
            { title: "Anker Soundcore Life Q30", price: 79.99, rating: 4.5, status: "active" },
        ];

        const documents = [];
        for (let i = 0; i < 247; i++) {
            const base = baseDocuments[i % baseDocuments.length];
            documents.push({
                _id: `656a1b${i.toString().padStart(4, '0')}8f1a2b3c4d5e6f7a`,
                title: base.title,
                price: base.price + (Math.random() * 50 - 25),
                currency: "USD",
                rating: base.rating + (Math.random() * 0.5 - 0.25),
                technical_date: "2025-12-01T00:00:00Z",
                scraped_at: new Date(2025, 11, Math.floor(Math.random() * 2) + 1, Math.floor(Math.random() * 24), Math.floor(Math.random() * 60)).toISOString(),
                status: base.status
            });
        }
        return documents;
    };

    const ALL_DOCUMENTS = generateMockDocuments();
    const totalDocuments = ALL_DOCUMENTS.length;
    const totalPages = Math.ceil(totalDocuments / itemsPerPage);
    
    // Pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentDocuments = ALL_DOCUMENTS.slice(startIndex, endIndex);

    const handlePageChange = (page) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    };

    const removeFilter = (filterToRemove) => {
        setActiveFilters(activeFilters.filter(f => f !== filterToRemove));
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to={`/dataflow/database/${id}`} className="p-2 hover:bg-slate-100 rounded-full text-secondary transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-bold text-main">Collection Documents</h1>
                            <span className="badge badge-neutral flex items-center gap-1">
                                <FileText size={12} /> {totalDocuments.toLocaleString()} Documents
                            </span>
                        </div>
                        <div className="text-sm text-secondary">
                            Viewing documents for <strong>db_main.products</strong>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-outline gap-2">
                        <Download size={16} />
                        Export
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="card p-4">
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-3">
                    <div className="relative flex-1 w-full md:max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search by _id, title, or any field..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-slate-50 w-full text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                        />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <button 
                            onClick={() => setShowFilterModal(!showFilterModal)}
                            className="btn btn-secondary gap-2"
                        >
                            <Filter size={16} />
                            Add Filter
                        </button>
                        <select 
                            value={itemsPerPage}
                            onChange={(e) => {
                                setItemsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="px-3 py-2 rounded-xl border border-transparent bg-white shadow-sm text-sm text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 cursor-pointer hover:bg-slate-50"
                        >
                            <option value={10}>10 per page</option>
                            <option value={20}>20 per page</option>
                            <option value={50}>50 per page</option>
                            <option value={100}>100 per page</option>
                        </select>
                    </div>
                </div>

                {/* Active Filters */}
                {activeFilters.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {activeFilters.map((filter, idx) => (
                            <span key={idx} className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--primary-light)] text-[var(--primary)] rounded-lg text-sm font-medium">
                                {filter}
                                <button onClick={() => removeFilter(filter)} className="hover:bg-[var(--primary)]/20 rounded-full p-0.5 transition-colors">
                                    <X size={14} />
                                </button>
                            </span>
                        ))}
                        <button 
                            onClick={() => setActiveFilters([])}
                            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                        >
                            Clear all
                        </button>
                    </div>
                )}

                {/* Filter Modal */}
                {showFilterModal && (
                    <div className="mt-4 p-4 border border-[var(--border)] rounded-xl bg-slate-50">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="text-xs font-medium text-muted uppercase mb-2 block">Status</label>
                                <select className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                                    <option value="">All Status</option>
                                    <option value="active">Active</option>
                                    <option value="out_of_stock">Out of Stock</option>
                                    <option value="discontinued">Discontinued</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted uppercase mb-2 block">Price Range</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="number" 
                                        placeholder="Min" 
                                        className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                    <input 
                                        type="number" 
                                        placeholder="Max" 
                                        className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted uppercase mb-2 block">Rating</label>
                                <select className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                                    <option value="">All Ratings</option>
                                    <option value="4.5">4.5+ Stars</option>
                                    <option value="4.0">4.0+ Stars</option>
                                    <option value="3.5">3.5+ Stars</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted uppercase mb-2 block">Date Range</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="date" 
                                        className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                    <input 
                                        type="date" 
                                        className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted uppercase mb-2 block">Currency</label>
                                <select className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                                    <option value="">All Currencies</option>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="GBP">GBP</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end gap-2 mt-4">
                            <button 
                                onClick={() => setShowFilterModal(false)}
                                className="btn btn-outline"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => {
                                    setActiveFilters([...activeFilters, 'Status: Active', 'Price: $200-$400']);
                                    setShowFilterModal(false);
                                }}
                                className="btn btn-primary"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Documents Table */}
            <div className="card p-0 overflow-hidden">
                <div className="table-container">
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th className="w-12">
                                    <input type="checkbox" className="rounded border-[var(--border)]" />
                                </th>
                                <th>Document ID</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Rating</th>
                                <th>Status</th>
                                <th>Scraped At</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentDocuments.map((doc) => (
                                <tr
                                    key={doc._id}
                                    className="group transition-colors hover:bg-orange-50/30"
                                >
                                    <td>
                                        <input type="checkbox" className="rounded border-[var(--border)]" />
                                    </td>
                                    <td>
                                        <span className="font-mono text-xs text-[var(--text-secondary)]">
                                            {doc._id.substring(0, 12)}...
                                        </span>
                                    </td>
                                    <td>
                                        <div className="font-medium text-[var(--text-main)] max-w-xs truncate">
                                            {doc.title}
                                        </div>
                                    </td>
                                    <td>
                                        <div className="font-medium font-['Outfit']">
                                            ${doc.price.toFixed(2)}
                                        </div>
                                        <div className="text-xs text-[var(--text-muted)]">{doc.currency}</div>
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            <Star size={14} className="text-yellow-500 fill-yellow-500" />
                                            <span className="font-medium">{doc.rating.toFixed(1)}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <StatusBadge status={doc.status} />
                                    </td>
                                    <td className="text-[var(--text-secondary)] text-sm">
                                        {new Date(doc.scraped_at).toLocaleString('en-US', { 
                                            month: 'short', 
                                            day: 'numeric', 
                                            hour: '2-digit', 
                                            minute: '2-digit' 
                                        })}
                                    </td>
                                    <td className="text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                className="btn btn-sm btn-secondary gap-1.5"
                                            >
                                                <Eye size={14} />
                                                View
                                            </button>
                                            <button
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
            </div>

            {/* Pagination */}
            <div className="card p-4 flex items-center justify-between">
                <div className="text-sm text-[var(--text-secondary)]">
                    Showing <span className="font-medium text-[var(--text-main)]">{startIndex + 1}</span> to{' '}
                    <span className="font-medium text-[var(--text-main)]">{Math.min(endIndex, totalDocuments)}</span> of{' '}
                    <span className="font-medium text-[var(--text-main)]">{totalDocuments.toLocaleString()}</span> documents
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="btn btn-sm btn-outline gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft size={16} />
                        Previous
                    </button>
                    
                    <div className="flex gap-1">
                        {[...Array(Math.min(5, totalPages))].map((_, idx) => {
                            let pageNum;
                            if (totalPages <= 5) {
                                pageNum = idx + 1;
                            } else if (currentPage <= 3) {
                                pageNum = idx + 1;
                            } else if (currentPage >= totalPages - 2) {
                                pageNum = totalPages - 4 + idx;
                            } else {
                                pageNum = currentPage - 2 + idx;
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={() => handlePageChange(pageNum)}
                                    className={`w-10 h-10 rounded-lg font-medium text-sm transition-all ${
                                        currentPage === pageNum
                                            ? 'bg-[var(--primary)] text-white shadow-sm'
                                            : 'text-[var(--text-secondary)] hover:bg-slate-100'
                                    }`}
                                >
                                    {pageNum}
                                </button>
                            );
                        })}
                    </div>

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="btn btn-sm btn-outline gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }) => {
    const styles = {
        active: { className: 'badge-success', label: 'Active' },
        out_of_stock: { className: 'badge-warning', label: 'Out of Stock' },
        discontinued: { className: 'badge-danger', label: 'Discontinued' },
    };
    const config = styles[status] || { className: 'badge-neutral', label: status };
    return <span className={`badge ${config.className}`}>{config.label}</span>;
};

export default DatabaseDocuments;
