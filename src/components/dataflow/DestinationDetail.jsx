import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Database, HardDrive, Clock, FileText, AlertTriangle, CheckCircle } from 'lucide-react';

const DestinationDetail = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/dataflow" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <div className="flex items-center gap-3 mb-1">
                        <h1 className="text-2xl font-bold text-main">db_main.products</h1>
                        <span className="badge badge-neutral flex items-center gap-1"><Database size={12} /> Collection</span>
                    </div>
                    <div className="text-sm text-secondary">
                        Linked to: <strong>My first project</strong> · Used by: <strong>Amazon Products, Ebay Listings, Walmart</strong>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <MetricCard title="24h Inserts" value="8,432" sub="↑ 15%" />
                <MetricCard title="Total Records" value="120.3k" sub="All time" />
                <MetricCard title="Last Insert" value="5m ago" sub="12:45 PM" />
                <MetricCard title="Tech Date" value="OK" sub="2025-12-01" color="text-success" />
                <MetricCard title="Duplicates" value="2.4%" sub="Last run" />
                <MetricCard title="Data Quality" value="97%" sub="Required fields" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content (Left 2/3) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {/* Source Scrapers */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Scrapers writing to this destination</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 text-xs uppercase text-muted">
                                    <tr>
                                        <th className="px-4 py-2 text-left">Scraper</th>
                                        <th className="px-4 py-2 text-left">Env</th>
                                        <th className="px-4 py-2 text-left">Last Run</th>
                                        <th className="px-4 py-2 text-left">Records</th>
                                        <th className="px-4 py-2 text-left">Quality</th>
                                        <th className="px-4 py-2 text-left">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-border">
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Amazon Products</td>
                                        <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">PROD</span></td>
                                        <td className="px-4 py-3 text-secondary">5m ago</td>
                                        <td className="px-4 py-3">1,247</td>
                                        <td className="px-4 py-3">96%</td>
                                        <td className="px-4 py-3"><span className="badge badge-success">Success</span></td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-3 font-medium">Ebay Listings</td>
                                        <td className="px-4 py-3"><span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">PROD</span></td>
                                        <td className="px-4 py-3 text-secondary">2h ago</td>
                                        <td className="px-4 py-3">850</td>
                                        <td className="px-4 py-3">88%</td>
                                        <td className="px-4 py-3"><span className="badge badge-warning">Warning</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Sample Documents */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Sample Documents</h3>
                        <div className="bg-slate-50 rounded border border-border p-4 font-mono text-xs text-secondary overflow-x-auto">
                            {`[
  {
    "_id": "656a1b2c...",
    "title": "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
    "price": 348.00,
    "currency": "USD",
    "rating": 4.5,
    "technical_date": "2025-12-01T00:00:00Z",
    "scraped_at": "2025-12-02T10:30:15Z"
  },
  {
    "_id": "656a1b2d...",
    "title": "Apple AirPods Pro (2nd Generation)",
    "price": 239.99,
    "currency": "USD",
    "rating": 4.7,
    "technical_date": "2025-12-01T00:00:00Z",
    "scraped_at": "2025-12-02T10:30:15Z"
  }
]`}
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                    {/* Trends */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-muted uppercase mb-4">Records per day (7d)</h3>
                        <div className="h-32 bg-slate-50 rounded border border-border flex items-end justify-between px-2 pb-2 gap-1">
                            {[40, 60, 45, 80, 70, 90, 85].map((h, i) => (
                                <div key={i} className="w-full bg-primary/20 rounded-t relative group">
                                    <div
                                        className="bg-primary absolute bottom-0 w-full rounded-t transition-all"
                                        style={{ height: `${h}%` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-sm font-bold text-muted uppercase mb-4">Duplicates % (10 runs)</h3>
                        <div className="h-32 bg-slate-50 rounded border border-border flex items-end justify-between px-2 pb-2 gap-1">
                            {[2, 3, 2, 5, 2, 12, 2, 3, 2, 2].map((h, i) => (
                                <div key={i} className="w-full bg-slate-200 rounded-t relative group">
                                    <div
                                        className={`absolute bottom-0 w-full rounded-t transition-all ${h > 10 ? 'bg-danger' : 'bg-success'}`}
                                        style={{ height: `${h * 5}%` }}
                                    ></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Health Notes */}
                    <div className="card bg-slate-50 border-none">
                        <h3 className="text-sm font-bold text-main mb-2">Health Notes</h3>
                        <p className="text-sm text-secondary">
                            No major issues detected in the last 24h. Duplicates spiked slightly on run #1230 but returned to normal.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricCard = ({ title, value, sub, color }) => (
    <div className="card p-4">
        <div className="text-xs font-medium text-muted uppercase mb-1">{title}</div>
        <div className={`text-xl font-bold text-main mb-1 ${color}`}>{value}</div>
        <div className="text-xs text-secondary">{sub}</div>
    </div>
);

export default DestinationDetail;
