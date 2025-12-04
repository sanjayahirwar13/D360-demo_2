import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, AlertTriangle, XCircle, ChevronLeft, ChevronRight, Filter } from 'lucide-react';

const RecordValidation = () => {
    const { id } = useParams();
    const [currentRecord, setCurrentRecord] = useState(1);
    const [filter, setFilter] = useState('All');
    const [sortBy, setSortBy] = useState('Random');
    
    // Mock validation data
    const validation = {
        scraperName: 'Amazon Products',
        collection: 'BL.main_products',
        lastInsert: '5m ago',
        totalRecords: 1247,
        sampleSize: 62,
        samplePercentage: 5,
    };

    const currentRecordData = {
        recordNumber: currentRecord,
        totalSample: 62,
        mongoData: {
            "_id": "6f8a3b2c1d...",
            "title": "Samsung 55\" TV",
            "price": "$499.99",
            "rating": "★★★★☆ 4.5 (234 reviews)",
            "availability": "In Stock",
            "brand": "Samsung",
            "scraped_at": "2024-01-15"
        },
        screenshot: {
            url: "amazon.com/dp/B08X...",
            shows: [
                { label: "Samsung 55\" 4K Smart TV", match: true },
                { label: "$499.99", match: true },
                { label: "★★★★☆ 4.5 (234 reviews)", match: true },
                { label: "In Stock", match: true }
            ]
        },
        validation: {
            completeness: { status: 'pass', percentage: 100, missing: [] },
            accuracy: { status: 'match', mismatches: [] },
            duplicate: { status: 'no', duplicateId: null }
        },
        manualValidation: {
            completenessOK: null,
            accuracyOK: null,
            markAsIssue: false,
            comments: ''
        }
    };

    const handlePrevious = () => {
        if (currentRecord > 1) setCurrentRecord(currentRecord - 1);
    };

    const handleNext = () => {
        if (currentRecord < 62) setCurrentRecord(currentRecord + 1);
    };

    const handleApproveAll = () => {
        alert('All 62 records approved!');
    };

    const handleFlagAll = () => {
        alert('All issues flagged for review!');
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/dataflow" className="p-2 hover:bg-slate-100 rounded-full text-[var(--text-secondary)]">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-[var(--text-main)]">
                            {validation.scraperName} - Last Run Validation
                        </h1>
                        <div className="text-sm text-[var(--text-secondary)] mt-1">
                            Collection: <span className="font-mono font-medium">{validation.collection}</span> | Last Insert: {validation.lastInsert} | Records: {validation.totalRecords.toLocaleString()}
                        </div>
                    </div>
                </div>
            </div>

            {/* Sample Info & Filters */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <div className="text-sm text-[var(--text-secondary)]">
                            Showing <span className="font-bold text-[var(--text-main)]">{validation.sampleSize} records</span> ({validation.samplePercentage}% sample) for manual validation
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-[var(--text-muted)]">[Sort:]</span>
                            <select 
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="text-sm px-3 py-1.5 border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            >
                                <option>Random</option>
                                <option>Incomplete</option>
                                <option>Inaccurate</option>
                                <option>Duplicates</option>
                            </select>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-[var(--text-muted)]">[Filter:]</span>
                            <select 
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="text-sm px-3 py-1.5 border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            >
                                <option>All</option>
                                <option>Issues Only</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div className="text-sm font-medium">
                        Record {currentRecordData.recordNumber}/{currentRecordData.totalSample}
                    </div>
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={handlePrevious}
                            disabled={currentRecord === 1}
                            className="btn btn-sm btn-secondary flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft size={16} />
                            Previous
                        </button>
                        <button 
                            onClick={handleNext}
                            disabled={currentRecord === 62}
                            className="btn btn-sm btn-secondary flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Side-by-Side Comparison */}
            <div className="grid grid-cols-2 gap-6">
                {/* MongoDB Data */}
                <div className="card">
                    <h3 className="text-lg font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <span className="text-lg">📄</span>
                        </div>
                        MongoDB Data
                    </h3>
                    <div className="bg-slate-900 rounded-lg p-4 overflow-auto max-h-96">
                        <pre className="text-xs text-green-400 font-mono">
{JSON.stringify(currentRecordData.mongoData, null, 2)}
                        </pre>
                    </div>

                    {/* Validation Flags */}
                    <div className="mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                            {currentRecordData.validation.completeness.status === 'pass' ? (
                                <>
                                    <CheckCircle size={16} className="text-emerald-600" />
                                    <span className="font-medium">Completeness: </span>
                                    <span className="text-emerald-600">✅ 100% - All required fields present</span>
                                </>
                            ) : (
                                <>
                                    <AlertTriangle size={16} className="text-amber-600" />
                                    <span className="font-medium">Completeness: </span>
                                    <span className="text-amber-600">⚠️ Some fields missing</span>
                                </>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            {currentRecordData.validation.accuracy.status === 'match' ? (
                                <>
                                    <CheckCircle size={16} className="text-emerald-600" />
                                    <span className="font-medium">Accuracy: </span>
                                    <span className="text-emerald-600">✅ Match - Data matches screenshot</span>
                                </>
                            ) : (
                                <>
                                    <AlertTriangle size={16} className="text-amber-600" />
                                    <span className="font-medium">Accuracy: </span>
                                    <span className="text-amber-600">⚠️ Mismatches detected</span>
                                </>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            {currentRecordData.validation.duplicate.status === 'no' ? (
                                <>
                                    <CheckCircle size={16} className="text-emerald-600" />
                                    <span className="font-medium">Duplicate: </span>
                                    <span className="text-emerald-600">❌ No - Unique record</span>
                                </>
                            ) : (
                                <>
                                    <XCircle size={16} className="text-red-600" />
                                    <span className="font-medium">Duplicate: </span>
                                    <span className="text-red-600">❌ Yes - Matches existing record</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Website Screenshot */}
                <div className="card">
                    <h3 className="text-lg font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                            <span className="text-lg">🖼️</span>
                        </div>
                        Website Screenshot
                    </h3>
                    <div className="bg-slate-100 rounded-lg p-4 min-h-96 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-sm text-[var(--text-muted)] mb-2">[Screenshot of actual product page]</div>
                            <div className="text-xs font-mono text-[var(--text-secondary)]">{currentRecordData.screenshot.url}</div>
                        </div>
                    </div>

                    {/* What Screenshot Shows */}
                    <div className="mt-4 space-y-2">
                        <div className="text-sm font-bold text-[var(--text-main)] mb-2">[Shows:]</div>
                        {currentRecordData.screenshot.shows.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-sm">
                                {item.match ? (
                                    <CheckCircle size={14} className="text-emerald-600 mt-0.5" />
                                ) : (
                                    <XCircle size={14} className="text-red-600 mt-0.5" />
                                )}
                                <span>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Manual Override */}
            <div className="card">
                <h3 className="text-lg font-bold text-[var(--text-main)] mb-4">Manual Validation</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">☑ Completeness OK</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">☑ Accuracy OK</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4" />
                            <span className="text-sm">🚩 Mark as Issue</span>
                        </label>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-[var(--text-main)] mb-2 block">Comments:</label>
                        <textarea 
                            className="w-full px-4 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                            rows="3"
                            placeholder="Add any notes or observations..."
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="btn btn-primary">
                            [Save & Next]
                        </button>
                        <button className="btn btn-secondary">
                            [Flag Issue]
                        </button>
                        <button className="btn btn-outline">
                            [Skip]
                        </button>
                    </div>
                </div>
            </div>

            {/* Summary & Batch Actions */}
            <div className="card bg-slate-50">
                <h3 className="text-lg font-bold text-[var(--text-main)] mb-4">## Summary After Validation</h3>
                <div className="space-y-3 mb-6">
                    <div className="text-sm">
                        <strong>Validation Complete - Amazon Products</strong>
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">
                        Sample Validated: <strong>62/62 records (5%)</strong>
                    </div>
                    <div className="text-sm">
                        <strong>Results:</strong>
                        <div className="ml-4 mt-2 space-y-1">
                            <div className="flex items-center gap-2">
                                <CheckCircle size={14} className="text-emerald-600" />
                                Passed: <strong>58 records (93.5%)</strong>
                            </div>
                            <div className="flex items-center gap-2">
                                <AlertTriangle size={14} className="text-amber-600" />
                                Issues: <strong>4 records (6.5%)</strong>
                                <div className="ml-4 text-xs text-[var(--text-muted)]">
                                    • Completeness: 2 records (missing 'price')
                                    <br />
                                    • Accuracy: 2 records (price mismatch)
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="text-sm text-[var(--text-muted)]">
                        Confidence Level: <strong>95% @ 5% sample</strong>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button 
                        onClick={handleApproveAll}
                        className="btn btn-primary"
                    >
                        [Approve Collection]
                    </button>
                    <button className="btn btn-secondary">
                        [Request Full Review]
                    </button>
                    <button className="btn btn-outline">
                        [Create Ticket]
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecordValidation;
