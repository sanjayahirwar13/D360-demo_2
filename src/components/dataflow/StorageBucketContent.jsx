import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, HardDrive, Folder, File, Download, Search, MoreVertical } from 'lucide-react';

const StorageBucketContent = () => {
    const { id } = useParams();

    const MOCK_FILES = [
        { name: 'raw_data/', type: 'folder', size: '-', modified: '2025-12-01 10:00 AM' },
        { name: 'processed/', type: 'folder', size: '-', modified: '2025-12-01 11:30 AM' },
        { name: 'logs/', type: 'folder', size: '-', modified: '2025-12-02 09:15 AM' },
        { name: 'manifest.json', type: 'file', size: '2.4 KB', modified: '2025-12-02 10:30 AM' },
        { name: 'data_export_20251201.csv', type: 'file', size: '45.2 MB', modified: '2025-12-01 11:45 PM' },
        { name: 'data_export_20251202.csv', type: 'file', size: '12.8 MB', modified: '2025-12-02 10:30 AM' },
    ];

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/dataflow" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-bold text-main">s3://archive/cases</h1>
                            <span className="badge badge-neutral flex items-center gap-1"><HardDrive size={12} /> Bucket Content</span>
                        </div>
                        <div className="text-sm text-secondary">
                            Region: <strong>us-east-1</strong> · Storage Class: <strong>Standard</strong>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="btn btn-primary flex items-center gap-2">
                        <Download size={16} />
                        Download All
                    </button>
                </div>
            </div>

            {/* File Browser */}
            <div className="card p-0 overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between bg-slate-50">
                    <div className="flex items-center gap-2 text-sm text-secondary">
                        <span className="font-medium text-main">root</span>
                        <span>/</span>
                    </div>
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
                        <input
                            type="text"
                            placeholder="Search files..."
                            className="pl-9 pr-4 py-1.5 rounded-lg border border-border bg-white w-full text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                        />
                    </div>
                </div>
                <table className="w-full">
                    <thead className="bg-slate-50 text-xs uppercase text-muted border-b border-border">
                        <tr>
                            <th className="px-6 py-3 text-left w-12"></th>
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Size</th>
                            <th className="px-6 py-3 text-left">Last Modified</th>
                            <th className="px-6 py-3 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {MOCK_FILES.map((file, i) => (
                            <tr key={i} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                                <td className="px-6 py-3 text-secondary">
                                    {file.type === 'folder' ? (
                                        <Folder size={20} className="text-blue-400 fill-blue-400/20" />
                                    ) : (
                                        <File size={20} className="text-slate-400" />
                                    )}
                                </td>
                                <td className="px-6 py-3 font-medium text-main">{file.name}</td>
                                <td className="px-6 py-3 text-secondary text-sm">{file.size}</td>
                                <td className="px-6 py-3 text-secondary text-sm">{file.modified}</td>
                                <td className="px-6 py-3 text-right">
                                    <button className="p-1 hover:bg-slate-200 rounded text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreVertical size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StorageBucketContent;
