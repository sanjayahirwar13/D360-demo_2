import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe, Server, AlertTriangle, Clock, Activity, FileText, CheckCircle, XCircle, TrendingUp, TrendingDown, Play, Eye, Settings, Wrench, ArrowUpRight, BarChart3 } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const SourceDetail = () => {
    const [showTestResults, setShowTestResults] = useState(false);

    const availabilityData = [
        { day: 'Mon', uptime: 100 },
        { day: 'Tue', uptime: 98 },
        { day: 'Wed', uptime: 95 },
        { day: 'Thu', uptime: 100 },
        { day: 'Fri', uptime: 100 },
        { day: 'Sat', uptime: 92 },
        { day: 'Sun', uptime: 98 },
    ];

    const responseTimeData = [
        { time: '00:00', ms: 400 },
        { time: '02:00', ms: 450 },
        { time: '04:00', ms: 600 },
        { time: '06:00', ms: 420 },
        { time: '08:00', ms: 380 },
        { time: '10:00', ms: 800 },
        { time: '12:00', ms: 450 },
        { time: '14:00', ms: 400 },
        { time: '16:00', ms: 420 },
        { time: '18:00', ms: 440 },
        { time: '20:00', ms: 410 },
        { time: '22:00', ms: 400 },
    ];

    return (
        <div className="flex flex-col gap-6">
            {/* Top Section: Metrics + Quick Info */}
            <div className="card bg-gradient-to-br from-slate-50 to-slate-100/50 border-2 border-slate-200">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                    <Link to="/sources" className="p-2 hover:bg-white rounded-full text-secondary transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <Globe size={24} className="text-[var(--text-secondary)]" />
                            <h1 className="text-2xl font-bold text-main">Amazon Products Site</h1>
                        </div>
                        <div className="text-sm text-secondary font-mono bg-white px-3 py-1.5 rounded-lg inline-block border border-slate-200">
                            https://www.amazon.com/products
                        </div>
                        <div className="flex items-center gap-3 mt-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                <CheckCircle size={14} className="text-emerald-600" />
                                Accessible
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
                                <Globe size={14} />
                                Website
                            </span>
                        </div>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                    <QuickMetric label="USED BY" value="3 scrapers" />
                    <QuickMetric label="LAST CHECKED" value="5m ago" sub="(Auto: 15m)" />
                    <QuickMetric label="AVG RESPONSE" value="450ms" sub="Last 30 runs" />
                    <QuickMetric label="LAST HTTP" value="200 OK" sub="98% Success" />
                    <QuickMetric label="COVERAGE" value="92%" sub="Target: 95%" />
                    <QuickMetric label="LAST CHANGE" value="2d ago" sub="Structure" />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-4 border-t border-slate-200">
                    <button className="btn btn-sm bg-emerald-500 hover:bg-emerald-600 text-white gap-2 shadow-sm">
                        <Play size={14} />
                        Test Now
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Eye size={14} />
                        View Live
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Wrench size={14} />
                        Test Selectors
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <FileText size={14} />
                        Create TS Update
                    </button>
                    <button className="btn btn-sm btn-outline gap-2">
                        <Settings size={14} />
                        Configure
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content (Left 2/3) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {/* Section 1: Scrapers Using This Source */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Scrapers Using This Source</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 border-b border-[var(--border)]">
                                    <tr>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Scraper</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Env</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Collection</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Last Run</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Records</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Status</th>
                                        <th className="px-3 py-2 text-right text-xs font-bold text-[var(--text-main)] uppercase">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[var(--border)]">
                                    <tr className="hover:bg-slate-50">
                                        <td className="px-3 py-3">
                                            <div className="font-medium text-[var(--text-main)]">Amazon Products</div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="inline-block text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">PROD</span>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="font-mono text-xs text-[var(--text-secondary)]">BL_main_products</span>
                                        </td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">5m ago</td>
                                        <td className="px-3 py-3">
                                            <div className="font-semibold text-[var(--text-main)]">1,247</div>
                                            <div className="text-xs text-emerald-600 flex items-center gap-1">
                                                <TrendingUp size={10} />
                                                3% vs avg
                                            </div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                                <CheckCircle size={10} />
                                                OK
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <Link to="/scrapers/1" className="text-xs text-[var(--primary)] hover:underline">View</Link>
                                                <span className="text-[var(--text-muted)]">|</span>
                                                <button className="text-xs text-[var(--primary)] hover:underline">Run</button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="px-3 py-3">
                                            <div className="font-medium text-[var(--text-main)]">Deals Aggregator</div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="inline-block text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-700">TEST</span>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="font-mono text-xs text-[var(--text-secondary)]">BL_deals</span>
                                        </td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">1h ago</td>
                                        <td className="px-3 py-3">
                                            <div className="font-semibold text-[var(--text-main)]">500</div>
                                            <div className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                                                ↔ Normal
                                            </div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                                <CheckCircle size={10} />
                                                OK
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <Link to="/scrapers/2" className="text-xs text-[var(--primary)] hover:underline">View</Link>
                                                <span className="text-[var(--text-muted)]">|</span>
                                                <button className="text-xs text-[var(--primary)] hover:underline">Run</button>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="px-3 py-3">
                                            <div className="font-medium text-[var(--text-main)]">Price Monitor</div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="inline-block text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">PROD</span>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="font-mono text-xs text-[var(--text-secondary)]">BL_prices</span>
                                        </td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">3h ago</td>
                                        <td className="px-3 py-3">
                                            <div className="font-semibold text-red-600">0</div>
                                            <div className="text-xs text-red-600">Expected 800</div>
                                        </td>
                                        <td className="px-3 py-3">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
                                                <XCircle size={10} />
                                                FAIL
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 text-right">
                                            <div className="flex items-center justify-end gap-1">
                                                <Link to="/scrapers/3" className="text-xs text-[var(--primary)] hover:underline">View</Link>
                                                <span className="text-[var(--text-muted)]">|</span>
                                                <button className="text-xs text-red-600 hover:underline font-medium">Fix</button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
                            <AlertTriangle size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                            <div className="text-sm">
                                <span className="font-medium text-amber-900">Impact:</span>
                                <span className="text-amber-800"> 1 scraper failing affects BL_prices collection (0 records in 3h)</span>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Current Status & Issues */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Current Status</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                                <CheckCircle size={20} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                                <div className="flex-1">
                                    <div className="font-medium text-emerald-900 mb-1">Source Accessible</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                <AlertTriangle size={20} className="text-amber-600 mt-0.5 flex-shrink-0" />
                                <div className="flex-1">
                                    <div className="font-medium text-amber-900 mb-1">Coverage Below Target (92% vs 95% target)</div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-[var(--border)]">
                                <div className="font-medium text-[var(--text-main)] mb-3">Active Issues:</div>
                                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                                    <li className="flex items-start gap-2">
                                        <span className="text-amber-600 mt-1">•</span>
                                        <span>8% of pages unreachable (pagination issue on pages 10+)</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-amber-600 mt-1">•</span>
                                        <span>Response time trending up (+15% over 7 days)</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="pt-4 border-t border-[var(--border)]">
                                <div className="font-medium text-[var(--text-main)] mb-2">Current Selectors: <span className="text-xs text-[var(--text-muted)]">(last verified: 2d ago)</span></div>
                                <div className="p-3 bg-slate-50 rounded border border-slate-200 font-mono text-xs text-[var(--text-secondary)]">
                                    .product-card, .product-title, .price, .rating-stars
                                </div>
                                <div className="flex items-center gap-2 mt-3">
                                    <button className="text-xs text-[var(--primary)] hover:underline font-medium">Test Selectors Now</button>
                                    <span className="text-[var(--text-muted)]">|</span>
                                    <button className="text-xs text-[var(--primary)] hover:underline">View HTML</button>
                                    <span className="text-[var(--text-muted)]">|</span>
                                    <button className="text-xs text-[var(--primary)] hover:underline">Compare to Archive</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Structure & Change History */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Structure & Change History</h3>
                        <div className="space-y-4">
                            {/* Visual Timeline */}
                            <div className="space-y-3">
                                <div className="flex gap-3">
                                    <div className="flex flex-col items-center">
                                        <div className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100"></div>
                                        <div className="w-0.5 h-full bg-slate-200 my-1"></div>
                                    </div>
                                    <div className="flex-1 pb-6">
                                        <div className="flex items-start justify-between mb-1">
                                            <div className="font-medium text-[var(--text-main)]">No Changes Detected</div>
                                            <span className="text-xs text-[var(--text-muted)]">Today · 5m ago</span>
                                        </div>
                                        <div className="text-sm text-[var(--text-secondary)] mb-3">Structure stable, all selectors working</div>
                                        <div className="p-3 bg-slate-50 rounded border border-slate-200">
                                            <div className="text-xs font-medium text-[var(--text-main)] mb-2">Current Selectors:</div>
                                            <div className="font-mono text-xs text-[var(--text-secondary)]">
                                                .product-card, .product-title, .price, .rating-stars
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex gap-3">
                                    <div className="flex flex-col items-center">
                                        <div className="w-3 h-3 rounded-full bg-amber-500 ring-4 ring-amber-100"></div>
                                        <div className="w-0.5 h-full bg-slate-200 my-1"></div>
                                    </div>
                                    <div className="flex-1 pb-6">
                                        <div className="flex items-start justify-between mb-1">
                                            <div className="font-medium text-[var(--text-main)]">Structure Changed</div>
                                            <span className="text-xs text-[var(--text-muted)]">2025-11-30 · 2d ago</span>
                                        </div>
                                        <div className="text-sm text-[var(--text-secondary)] mb-3">
                                            Product card layout modified. Price selector changed.
                                        </div>
                                        
                                        {/* Before/After Comparison */}
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-3 bg-red-50 border border-red-200 rounded">
                                                <div className="text-xs font-bold text-red-700 uppercase mb-2">Before:</div>
                                                <div className="font-mono text-xs text-red-800">
                                                    .price-old
                                                </div>
                                            </div>
                                            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded">
                                                <div className="text-xs font-bold text-emerald-700 uppercase mb-2">After:</div>
                                                <div className="font-mono text-xs text-emerald-800">
                                                    .price-new
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-2 mt-3">
                                            <button className="text-xs text-[var(--primary)] hover:underline font-medium">View Full Diff</button>
                                            <span className="text-[var(--text-muted)]">|</span>
                                            <button className="text-xs text-[var(--primary)] hover:underline">Rollback</button>
                                            <span className="text-[var(--text-muted)]">|</span>
                                            <button className="text-xs text-[var(--primary)] hover:underline">Test Both Versions</button>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <div className="flex flex-col items-center">
                                        <div className="w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-100"></div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-1">
                                            <div className="font-medium text-[var(--text-main)]">Site Accessible</div>
                                            <span className="text-xs text-[var(--text-muted)]">2025-11-15 · 17d ago</span>
                                        </div>
                                        <div className="text-sm text-[var(--text-secondary)]">All systems operational</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 5: HTTP Status Breakdown */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">HTTP Status (24h)</h3>
                        <div className="space-y-3 mb-4">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                        <span className="text-sm text-[var(--text-secondary)]">200 OK</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold text-[var(--text-main)]">1,258 (98.2%)</span>
                                        <CheckCircle size={14} className="text-emerald-600" />
                                    </div>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500" style={{ width: '98.2%' }}></div>
                                </div>
                            </div>
                            
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                        <span className="text-sm text-[var(--text-secondary)]">403 Forbidden</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold text-[var(--text-main)]">12 (0.9%)</span>
                                        <AlertTriangle size={14} className="text-amber-600" />
                                    </div>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-amber-500" style={{ width: '0.9%' }}></div>
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                        <span className="text-sm text-[var(--text-secondary)]">500 Error</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold text-[var(--text-main)]">11 (0.9%)</span>
                                        <XCircle size={14} className="text-red-600" />
                                    </div>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-red-500" style={{ width: '0.9%' }}></div>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-[var(--border)]">
                            <div className="font-medium text-[var(--text-main)] mb-3">Recent Errors (Last 3):</div>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start gap-2 text-[var(--text-secondary)]">
                                    <span className="text-red-500 mt-1">•</span>
                                    <span><strong className="text-[var(--text-main)]">5m ago:</strong> 500 Error on /products/page-15</span>
                                </li>
                                <li className="flex items-start gap-2 text-[var(--text-secondary)]">
                                    <span className="text-amber-500 mt-1">•</span>
                                    <span><strong className="text-[var(--text-main)]">1h ago:</strong> 403 Forbidden (IP blocked temporarily, auto-recovered)</span>
                                </li>
                                <li className="flex items-start gap-2 text-[var(--text-secondary)]">
                                    <span className="text-red-500 mt-1">•</span>
                                    <span><strong className="text-[var(--text-main)]">2h ago:</strong> 500 Error on /products/page-15</span>
                                </li>
                            </ul>
                            <div className="flex items-center gap-2 mt-4">
                                <button className="text-xs text-[var(--primary)] hover:underline font-medium">View All Errors</button>
                                <span className="text-[var(--text-muted)]">|</span>
                                <button className="text-xs text-[var(--primary)] hover:underline">Check IP Status</button>
                            </div>
                        </div>
                    </div>

                    {/* Section 6: Test Results */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4">Recent Tests</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-slate-50 border-b border-[var(--border)]">
                                    <tr>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Time</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Initiated</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Result</th>
                                        <th className="px-3 py-2 text-left text-xs font-bold text-[var(--text-main)] uppercase">Details</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[var(--border)]">
                                    <tr className="hover:bg-slate-50">
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">5m ago</td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">Auto</td>
                                        <td className="px-3 py-3">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                                <CheckCircle size={10} />
                                                Pass
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">200 OK, 423ms, all selectors found</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">1h ago</td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">Manual</td>
                                        <td className="px-3 py-3">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                                                <AlertTriangle size={10} />
                                                Warn
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">200 OK, 650ms (slow), pagination selector missing</td>
                                    </tr>
                                    <tr className="hover:bg-slate-50">
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">3h ago</td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">Auto</td>
                                        <td className="px-3 py-3">
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                                <CheckCircle size={10} />
                                                Pass
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 text-[var(--text-secondary)]">200 OK, 445ms, all selectors found</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                    {/* Section 4: Availability Chart */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-[var(--text-main)] uppercase mb-4">Availability (7D)</h3>
                        <div className="h-40">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={availabilityData}>
                                    <XAxis 
                                        dataKey="day" 
                                        tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                        axisLine={{ stroke: 'var(--border)' }}
                                    />
                                    <YAxis 
                                        domain={[0, 100]}
                                        tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                        axisLine={{ stroke: 'var(--border)' }}
                                    />
                                    <Tooltip 
                                        contentStyle={{ 
                                            backgroundColor: 'white', 
                                            border: '1px solid var(--border)',
                                            borderRadius: '8px',
                                            fontSize: '12px'
                                        }}
                                        formatter={(value) => [`${value}%`, 'Uptime']}
                                    />
                                    <Bar dataKey="uptime" radius={[4, 4, 0, 0]}>
                                        {availabilityData.map((entry, index) => (
                                            <Bar key={`bar-${index}`} fill={entry.uptime < 95 ? '#F59E0B' : '#10B981'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-[var(--text-secondary)]">98.5% uptime</span>
                                <TrendingUp size={14} className="text-emerald-600" />
                            </div>
                            <div className="text-xs text-[var(--text-muted)]">
                                Baseline: 99%
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Response Time Chart */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-[var(--text-main)] uppercase mb-4">Response Time (24H)</h3>
                        <div className="h-40">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={responseTimeData}>
                                    <defs>
                                        <linearGradient id="colorMs" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <XAxis 
                                        dataKey="time" 
                                        tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                        axisLine={{ stroke: 'var(--border)' }}
                                    />
                                    <YAxis 
                                        tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                                        axisLine={{ stroke: 'var(--border)' }}
                                    />
                                    <Tooltip 
                                        contentStyle={{ 
                                            backgroundColor: 'white', 
                                            border: '1px solid var(--border)',
                                            borderRadius: '8px',
                                            fontSize: '12px'
                                        }}
                                        formatter={(value) => [`${value}ms`, 'Response Time']}
                                    />
                                    <Area 
                                        type="monotone" 
                                        dataKey="ms" 
                                        stroke="#3B82F6" 
                                        strokeWidth={2}
                                        fillOpacity={1} 
                                        fill="url(#colorMs)" 
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-4 space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-[var(--text-secondary)]">Avg: 450ms</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs">
                                <span className="text-[var(--text-muted)]">Baseline: 400ms (+12%)</span>
                                <AlertTriangle size={12} className="text-amber-600" />
                            </div>
                            <div className="text-xs font-medium text-amber-700 flex items-center gap-1">
                                <TrendingUp size={12} />
                                Trending slower
                            </div>
                        </div>
                    </div>

                    {/* Coverage Progress */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-main mb-3">Coverage Progress</h3>
                        <div className="space-y-3">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-secondary">Current</span>
                                    <span className="font-bold text-main">92%</span>
                                </div>
                                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-amber-500" style={{ width: '92%' }}></div>
                                </div>
                            </div>
                            <div className="pt-2 border-t border-border">
                                <div className="text-xs text-secondary space-y-1">
                                    <div className="flex justify-between">
                                        <span>Expected Pages</span>
                                        <span className="font-medium">1,000</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Pages Found</span>
                                        <span className="font-medium text-success">920</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Missing</span>
                                        <span className="font-medium text-warning">80</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Issues */}
                    <div className="card">
                        <h3 className="text-sm font-bold text-main mb-3">Recent Issues</h3>
                        <div className="space-y-2 text-xs">
                            <div className="flex items-start gap-2 p-2 bg-amber-50 rounded border border-amber-200">
                                <AlertTriangle size={14} className="text-warning mt-0.5 flex-shrink-0" />
                                <div>
                                    <div className="font-medium text-main">Slow Response</div>
                                    <div className="text-muted">Peak: 2.3s · 4h ago</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-2 p-2 bg-slate-50 rounded border border-slate-200">
                                <Clock size={14} className="text-muted mt-0.5 flex-shrink-0" />
                                <div>
                                    <div className="font-medium text-main">Timeout (recovered)</div>
                                    <div className="text-muted">1 request · 6h ago</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const QuickMetric = ({ label, value, sub }) => (
    <div className="bg-white border border-slate-200 rounded-lg p-3">
        <div className="text-xs font-bold text-[var(--text-muted)] uppercase mb-1">{label}</div>
        <div className="text-base font-bold text-[var(--text-main)] mb-0.5">{value}</div>
        {sub && <div className="text-xs text-[var(--text-secondary)]">{sub}</div>}
    </div>
);

const MetricCard = ({ title, value, sub, color = 'text-main' }) => (
    <div className="card p-4">
        <div className="text-xs text-muted uppercase mb-1">{title}</div>
        <div className={`text-2xl font-bold font-['Outfit'] ${color} mb-0.5`}>{value}</div>
        <div className="text-xs text-secondary">{sub}</div>
    </div>
);

export default SourceDetail;