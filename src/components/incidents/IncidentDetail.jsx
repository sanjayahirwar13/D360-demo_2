import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Search, Activity, Zap, Clock, CheckCircle, XCircle, FileText, Sparkles, TrendingUp, MessageSquare, Paperclip, Send, UserPlus, Edit, PlayCircle, AlertCircle, Link2 } from 'lucide-react';

const IncidentDetail = () => {
    const [chatMessage, setChatMessage] = useState('');
    const [assigneeDropdownOpen, setAssigneeDropdownOpen] = useState(false);
    const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
    const [currentAssignee, setCurrentAssignee] = useState('John Doe');
    const [currentStatus, setCurrentStatus] = useState('Investigating');

    const teamMembers = ['John Doe', 'Maria', 'Alex Chen', 'Sarah Kim'];
    const statuses = ['Open', 'Investigating', 'Waiting', 'Resolved', 'Snoozed'];

    // Mock historical similar incidents
    const similarIncidents = [
        { id: 'INC-2025-0008', match: '85%', issue: 'CSS Selector Changed', component: 'Amazon Products', fixedIn: '2h', solution: 'Updated .product-card selector' },
        { id: 'INC-2024-0234', match: '72%', issue: 'Pagination Broken', component: 'Amazon Products', fixedIn: '4h', solution: 'Fixed page iterator logic' },
    ];

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/incidents" className="p-2 hover:bg-slate-100 rounded-full text-secondary">
                    <ArrowLeft size={20} />
                </Link>
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-2xl font-bold text-main">Repeated Failure: Court Cases MX</h1>
                        <span className="badge badge-danger">Critical</span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-green-100 text-green-700">PROD</span>
                    </div>
                    <div className="text-sm text-secondary">
                        <span className="font-mono text-xs">INC-2025-0012</span>
                        <span className="mx-2">•</span>
                        <span>Scraper: <strong>Court Cases MX</strong></span>
                        <span className="mx-2">→</span>
                        <span>Collection: <strong className="font-mono">BL_cases</strong></span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content (Left 2/3) */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    
                    {/* PILLAR 1: Understanding (What Happened) */}
                    <div className="card border-2 border-blue-200">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">1</div>
                            <h2 className="text-lg font-bold text-[var(--text-main)]">Understanding: What Happened</h2>
                        </div>

                        {/* Key Fields */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 p-4 bg-blue-50 rounded-lg">
                            <InfoField label="Incident Type" value="Repeated Failure" />
                            <InfoField label="Severity" value="Critical" valueColor="text-red-600 font-bold" />
                            <InfoField label="Affected Component" value="Court Cases MX" />
                            <InfoField label="Collection" value="BL_cases" mono />
                            <InfoField label="Environment" value="PROD" badge />
                            <InfoField label="First Detected" value="2h ago" />
                            <InfoField label="Last Occurred" value="5m ago" />
                            <InfoField label="Occurrences" value="15 times" valueColor="text-red-600 font-bold" />
                        </div>

                        {/* AI Summary */}
                        <div className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200 mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles size={18} className="text-purple-600" />
                                <h3 className="font-bold text-[var(--text-main)] text-sm uppercase">AI Summary</h3>
                            </div>
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                The Court Cases MX scraper has failed 15 consecutive times over the past 2 hours due to HTTP 403 errors. 
                                The target website appears to have implemented IP-based blocking. All scraping attempts are being rejected 
                                before reaching the data extraction phase.
                            </p>
                        </div>

                        {/* Impact */}
                        <div className="border-t border-slate-200 pt-4">
                            <h3 className="font-bold text-[var(--text-main)] mb-3">Impact Assessment</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                                    <div className="text-xs text-[var(--text-muted)] mb-1">Business Impact</div>
                                    <div className="font-bold text-red-700">No data 4h</div>
                                </div>
                                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                                    <div className="text-xs text-[var(--text-muted)] mb-1">Records Lost</div>
                                    <div className="font-bold text-red-700">~400 cases</div>
                                </div>
                                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                                    <div className="text-xs text-[var(--text-muted)] mb-1">Affected Scrapers</div>
                                    <div className="font-bold text-amber-700">1 scraper</div>
                                </div>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className="border-t border-slate-200 pt-4 mt-4">
                            <h3 className="font-bold text-[var(--text-main)] mb-3">Timeline</h3>
                            <div className="relative h-16 bg-slate-100 rounded-lg overflow-hidden">
                                {/* Timeline bar visualization */}
                                <div className="absolute inset-0 flex items-center px-4">
                                    <div className="flex-1 flex items-center justify-between relative">
                                        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-300 -translate-y-1/2"></div>
                                        
                                        {/* Start */}
                                        <div className="relative z-10 flex flex-col items-center">
                                            <div className="w-3 h-3 rounded-full bg-emerald-500 mb-2"></div>
                                            <span className="text-xs font-medium text-[var(--text-main)]">Normal</span>
                                            <span className="text-[10px] text-[var(--text-muted)]">4h ago</span>
                                        </div>

                                        {/* First failure */}
                                        <div className="relative z-10 flex flex-col items-center">
                                            <div className="w-4 h-4 rounded-full bg-amber-500 mb-2 animate-pulse"></div>
                                            <span className="text-xs font-medium text-amber-700">First Fail</span>
                                            <span className="text-[10px] text-[var(--text-muted)]">2h ago</span>
                                        </div>

                                        {/* Peak */}
                                        <div className="relative z-10 flex flex-col items-center">
                                            <div className="w-5 h-5 rounded-full bg-red-500 mb-2 ring-4 ring-red-200"></div>
                                            <span className="text-xs font-medium text-red-700">Peak (15x)</span>
                                            <span className="text-[10px] text-[var(--text-muted)]">1h ago</span>
                                        </div>

                                        {/* Current */}
                                        <div className="relative z-10 flex flex-col items-center">
                                            <div className="w-4 h-4 rounded-full bg-red-500 mb-2 animate-pulse"></div>
                                            <span className="text-xs font-medium text-red-700">Ongoing</span>
                                            <span className="text-[10px] text-[var(--text-muted)]">5m ago</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PILLAR 2: Analysis (Diagnosing the Problem) */}
                    <div className="card border-2 border-amber-200">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold">2</div>
                            <h2 className="text-lg font-bold text-[var(--text-main)]">Analysis: Diagnosing the Problem</h2>
                        </div>

                        {/* Stage 1: Deterministic Rules */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <CheckCircle size={16} className="text-emerald-600" />
                                <h3 className="font-bold text-[var(--text-main)] text-sm">Stage 1: Deterministic Rules</h3>
                            </div>
                            <div className="space-y-2 pl-6">
                                <RuleCheck result="fail" text="HTTP Status: 403 Forbidden (15/15 requests)" />
                                <RuleCheck result="fail" text="Source Accessibility: Blocked" />
                                <RuleCheck result="pass" text="Selector Validation: N/A (blocked before parsing)" />
                                <RuleCheck result="pass" text="Server Health: OK" />
                            </div>
                            <div className="mt-3 pl-6 p-3 bg-amber-50 rounded border border-amber-200">
                                <div className="text-sm font-medium text-amber-900">
                                    ✓ Categorized as: <strong>Source IP Blocked</strong>
                                </div>
                            </div>
                        </div>

                        {/* Stage 2: Historical Pattern Matching */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <Search size={16} className="text-blue-600" />
                                <h3 className="font-bold text-[var(--text-main)] text-sm">Stage 2: Historical Pattern Matching</h3>
                            </div>
                            <div className="pl-6">
                                <div className="text-sm text-[var(--text-secondary)] mb-3">
                                    Found <strong className="text-[var(--text-main)]">2 similar incidents</strong> in historical database:
                                </div>
                                <div className="space-y-3">
                                    {similarIncidents.map(inc => (
                                        <div key={inc.id} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    <Link to={`/incidents/${inc.id}`} className="font-mono text-sm text-blue-600 hover:underline">
                                                        {inc.id}
                                                    </Link>
                                                    <span className="text-xs px-2 py-0.5 rounded bg-blue-200 text-blue-800 font-bold">
                                                        {inc.match} match
                                                    </span>
                                                </div>
                                                <span className="text-xs text-[var(--text-muted)]">Resolved in {inc.fixedIn}</span>
                                            </div>
                                            <div className="text-sm text-[var(--text-secondary)] mb-1">
                                                <strong>{inc.issue}</strong> · {inc.component}
                                            </div>
                                            <div className="text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded inline-block">
                                                ✓ Solution: {inc.solution}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Root Cause */}
                        <div className="mb-6 p-4 bg-slate-50 rounded-lg border-l-4 border-l-amber-500">
                            <h3 className="font-bold text-[var(--text-main)] mb-2">Root Cause</h3>
                            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                                The target website (courtcases.state.mx) has implemented IP-based rate limiting or blocking. 
                                The scraper's current IP address has been flagged after repeated requests. All HTTP requests 
                                are being rejected with 403 Forbidden before reaching the content.
                            </p>
                        </div>

                        {/* Metrics Comparison */}
                        <div className="mb-6">
                            <h3 className="font-bold text-[var(--text-main)] mb-3">Metrics Comparison</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                                    <div className="text-xs font-bold text-emerald-700 uppercase mb-2">Last 5 Runs Average</div>
                                    <div className="space-y-1 text-sm">
                                        <div className="flex justify-between"><span>Records:</span> <span className="font-medium">~100/run</span></div>
                                        <div className="flex justify-between"><span>Success Rate:</span> <span className="font-medium">100%</span></div>
                                        <div className="flex justify-between"><span>HTTP 200:</span> <span className="font-medium">98%</span></div>
                                    </div>
                                </div>
                                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                                    <div className="text-xs font-bold text-red-700 uppercase mb-2">Current Run</div>
                                    <div className="space-y-1 text-sm">
                                        <div className="flex justify-between"><span>Records:</span> <span className="font-medium text-red-700">0</span></div>
                                        <div className="flex justify-between"><span>Success Rate:</span> <span className="font-medium text-red-700">0%</span></div>
                                        <div className="flex justify-between"><span>HTTP 403:</span> <span className="font-medium text-red-700">100%</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recommended Actions */}
                        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
                            <h3 className="font-bold text-[var(--text-main)] mb-3 flex items-center gap-2">
                                <Sparkles size={16} className="text-emerald-600" />
                                Recommended Actions
                            </h3>
                            <ul className="space-y-2 mb-4">
                                <li className="flex items-start gap-2 text-sm">
                                    <CheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                                    <span>Switch to residential proxy or rotate IP addresses</span>
                                </li>
                                <li className="flex items-start gap-2 text-sm">
                                    <CheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                                    <span>Implement exponential backoff (wait 1h before retry)</span>
                                </li>
                                <li className="flex items-start gap-2 text-sm">
                                    <CheckCircle size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                                    <span>Add random user-agent rotation and request headers</span>
                                </li>
                            </ul>
                            <div className="flex gap-2">
                                <button className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white gap-1">
                                    <PlayCircle size={14} />
                                    Apply Fix & Re-run
                                </button>
                                <button className="btn btn-sm btn-outline gap-1">
                                    <FileText size={14} />
                                    View Logs
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* PILLAR 3: Resolution (Who's Fixing It) */}
                    <div className="card border-2 border-emerald-200">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm font-bold">3</div>
                            <h2 className="text-lg font-bold text-[var(--text-main)]">Resolution: Who's Fixing It</h2>
                        </div>

                        {/* Ownership */}
                        <div className="mb-6 p-4 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-[var(--text-main)] mb-4">Ownership & Status</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <InfoField label="Reported By" value="System Auto" />
                                <div>
                                    <div className="text-xs text-[var(--text-muted)] mb-1">Assigned To</div>
                                    <div className="relative">
                                        <button
                                            onClick={() => setAssigneeDropdownOpen(!assigneeDropdownOpen)}
                                            className="flex items-center gap-1 text-sm font-medium text-[var(--text-main)] hover:text-[var(--primary)]"
                                        >
                                            {currentAssignee}
                                            <Edit size={12} />
                                        </button>
                                        {assigneeDropdownOpen && (
                                            <>
                                                <div className="fixed inset-0 z-10" onClick={() => setAssigneeDropdownOpen(false)}></div>
                                                <div className="absolute left-0 top-full mt-1 bg-white border border-[var(--border)] rounded-lg shadow-lg z-20 min-w-[150px]">
                                                    {teamMembers.map(member => (
                                                        <button
                                                            key={member}
                                                            onClick={() => {
                                                                setCurrentAssignee(member);
                                                                setAssigneeDropdownOpen(false);
                                                            }}
                                                            className="w-full px-4 py-2 text-left text-sm hover:bg-slate-50"
                                                        >
                                                            {member}
                                                        </button>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-[var(--text-muted)] mb-1">Status</div>
                                    <div className="relative">
                                        <button
                                            onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                                            className="flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-blue-800"
                                        >
                                            {currentStatus}
                                            <Edit size={12} />
                                        </button>
                                        {statusDropdownOpen && (
                                            <>
                                                <div className="fixed inset-0 z-10" onClick={() => setStatusDropdownOpen(false)}></div>
                                                <div className="absolute left-0 top-full mt-1 bg-white border border-[var(--border)] rounded-lg shadow-lg z-20 min-w-[150px]">
                                                    {statuses.map(status => (
                                                        <button
                                                            key={status}
                                                            onClick={() => {
                                                                setCurrentStatus(status);
                                                                setStatusDropdownOpen(false);
                                                            }}
                                                            className="w-full px-4 py-2 text-left text-sm hover:bg-slate-50"
                                                        >
                                                            {status}
                                                        </button>
                                                    ))}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <InfoField label="Last Activity" value="30m ago" />
                            </div>
                            <div className="flex gap-2">
                                <button className="btn btn-sm btn-outline gap-1">
                                    <Clock size={14} />
                                    Snooze
                                </button>
                                <button className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white gap-1">
                                    <CheckCircle size={14} />
                                    Mark Resolved
                                </button>
                            </div>
                        </div>

                        {/* Thread Chat */}
                        <div className="mb-6">
                            <h3 className="font-bold text-[var(--text-main)] mb-4">Discussion Thread</h3>
                            <div className="space-y-3 mb-4 max-h-[400px] overflow-y-auto p-4 bg-slate-50 rounded-lg">
                                {/* System message */}
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center flex-shrink-0">
                                        🤖
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-medium text-sm">System</span>
                                            <span className="text-xs text-[var(--text-muted)]">2h ago</span>
                                        </div>
                                        <div className="text-sm text-[var(--text-secondary)] bg-white p-3 rounded-lg border border-slate-200">
                                            Incident auto-created: 5 consecutive failures detected for Court Cases MX scraper
                                        </div>
                                    </div>
                                </div>

                                {/* User message 1 */}
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-purple-200 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                                        M
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-medium text-sm">Maria</span>
                                            <span className="text-xs text-[var(--text-muted)]">1h 45m ago</span>
                                        </div>
                                        <div className="text-sm text-[var(--text-secondary)] bg-white p-3 rounded-lg border border-slate-200">
                                            <span className="text-blue-600 font-medium">@John</span> looks like IP blocking issue. 
                                            All requests returning 403. Should we rotate proxy?
                                        </div>
                                    </div>
                                </div>

                                {/* User message 2 */}
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                                        J
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-medium text-sm">John Doe</span>
                                            <span className="text-xs text-[var(--text-muted)]">30m ago</span>
                                        </div>
                                        <div className="text-sm text-[var(--text-secondary)] bg-white p-3 rounded-lg border border-slate-200">
                                            Good catch! Switching to residential proxy pool now. Re-running in 5 min.
                                        </div>
                                        <div className="mt-2 flex items-center gap-2 p-2 bg-blue-50 rounded border border-blue-200 text-xs">
                                            <Paperclip size={12} className="text-blue-600" />
                                            <span className="text-blue-700 font-medium">proxy-config-update.png</span>
                                            <span className="text-[var(--text-muted)]">(24 KB)</span>
                                        </div>
                                    </div>
                                </div>

                                {/* System update */}
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center flex-shrink-0">
                                        🤖
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-medium text-sm">System</span>
                                            <span className="text-xs text-[var(--text-muted)]">25m ago</span>
                                        </div>
                                        <div className="text-sm text-[var(--text-secondary)] bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                                            ✓ Run #job_20251201_154500 completed successfully (120 records)
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Message Input */}
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={chatMessage}
                                    onChange={(e) => setChatMessage(e.target.value)}
                                    placeholder="Type message... (@mention teammates)"
                                    className="flex-1 px-4 py-2 rounded-lg border border-[var(--border)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                                <button className="btn btn-sm btn-outline gap-1">
                                    <Paperclip size={14} />
                                </button>
                                <button className="btn btn-sm btn-primary gap-1">
                                    <Send size={14} />
                                    Send
                                </button>
                            </div>
                        </div>

                        {/* Activity Log */}
                        <div className="border-t border-slate-200 pt-4">
                            <h3 className="font-bold text-[var(--text-main)] mb-4">Activity Log</h3>
                            <div className="space-y-2 text-sm">
                                <ActivityLogItem time="30m ago" user="John Doe" action="added attachment: proxy-config-update.png" />
                                <ActivityLogItem time="1h ago" user="Maria" action="mentioned @John in comment" />
                                <ActivityLogItem time="1h 30m ago" user="John Doe" action="changed assignee to: John Doe" />
                                <ActivityLogItem time="2h ago" user="System" action="created incident INC-2025-0012" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Right 1/3) */}
                <div className="flex flex-col gap-6">
                    {/* Quick Actions */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <Zap size={18} className="text-warning" /> Quick Actions
                        </h3>
                        <div className="flex flex-col gap-2">
                            <button className="btn btn-primary w-full justify-start gap-2 text-sm">
                                <PlayCircle size={14} /> 
                                Re-run scraper now
                            </button>
                            <button className="btn btn-outline w-full justify-start gap-2 text-sm">
                                <FileText size={14} /> 
                                View full error logs
                            </button>
                            <button className="btn btn-outline w-full justify-start gap-2 text-sm">
                                <AlertTriangle size={14} /> 
                                Alert team via Slack
                            </button>
                            <button className="btn btn-outline w-full justify-start gap-2 text-sm">
                                <Clock size={14} /> 
                                Disable scheduler
                            </button>
                        </div>
                    </div>

                    {/* Historical Context */}
                    <div className="card">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <Activity size={18} className="text-secondary" /> Historical Context
                        </h3>
                        <div className="mb-4">
                            <div className="text-xs text-muted uppercase mb-2">Last 10 Runs</div>
                            <div className="flex gap-1 mb-1">
                                {[1, 1, 1, 1, 0, 0, 1, 1, 1, 0].map((s, i) => (
                                    <div key={i} className={`w-3 h-3 rounded-full ${s ? 'bg-success' : 'bg-danger'}`}></div>
                                ))}
                            </div>
                            <div className="text-xs text-secondary">Success Rate: 70% (trending down)</div>
                        </div>
                        <div>
                            <div className="text-xs text-muted uppercase mb-2">Recent Pattern</div>
                            <ul className="list-disc list-inside text-xs text-secondary space-y-1">
                                <li>HTTP 403 errors (15x in 2h)</li>
                                <li>IP blocking detected (3x)</li>
                                <li>Zero records collected (15x)</li>
                            </ul>
                        </div>
                    </div>

                    {/* Related Components */}
                    <div className="card bg-blue-50 border-blue-200">
                        <h3 className="font-bold text-main mb-4 flex items-center gap-2">
                            <Link2 size={18} className="text-blue-600" /> Related Components
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div>
                                <div className="text-xs text-[var(--text-muted)] mb-1">Scraper</div>
                                <Link to="/scrapers/1" className="text-blue-600 hover:underline font-medium">
                                    Court Cases MX →
                                </Link>
                            </div>
                            <div>
                                <div className="text-xs text-[var(--text-muted)] mb-1">Source</div>
                                <Link to="/sources/1" className="text-blue-600 hover:underline font-medium">
                                    courtcases.state.mx →
                                </Link>
                            </div>
                            <div>
                                <div className="text-xs text-[var(--text-muted)] mb-1">Collection</div>
                                <Link to="/dataflow" className="text-blue-600 hover:underline font-medium font-mono text-xs">
                                    BL_cases →
                                </Link>
                            </div>
                            <div>
                                <div className="text-xs text-[var(--text-muted)] mb-1">Server</div>
                                <Link to="/servers/1" className="text-blue-600 hover:underline font-medium">
                                    ssh-vm-eu1 →
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Metadata */}
                    <div className="card bg-slate-50 border-none">
                        <h3 className="font-bold text-main mb-3 text-sm">Incident Metadata</h3>
                        <div className="space-y-2 text-xs text-secondary">
                            <div className="flex justify-between">
                                <span>ID</span> 
                                <span className="font-mono text-[var(--text-main)]">INC-2025-0012</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Created</span> 
                                <span>2h ago</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Updated</span> 
                                <span>30m ago</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Priority</span> 
                                <span className="font-bold text-red-600">P1 - Critical</span>
                            </div>
                            <div className="flex justify-between">
                                <span>SLA Target</span> 
                                <span className="font-medium text-amber-600">2h (1.5h elapsed)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InfoField = ({ label, value, valueColor, mono, badge }) => (
    <div>
        <div className="text-xs text-[var(--text-muted)] mb-1">{label}</div>
        {badge ? (
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                {value}
            </span>
        ) : (
            <div className={`text-sm font-medium ${valueColor || 'text-[var(--text-main)]'} ${mono ? 'font-mono' : ''}`}>
                {value}
            </div>
        )}
    </div>
);

const RuleCheck = ({ result, text }) => {
    const icons = {
        pass: <CheckCircle size={14} className="text-emerald-600" />,
        fail: <XCircle size={14} className="text-red-600" />,
    };
    return (
        <div className="flex items-start gap-2 text-sm">
            {icons[result]}
            <span className={result === 'fail' ? 'text-red-700 font-medium' : 'text-[var(--text-secondary)]'}>{text}</span>
        </div>
    );
};

const ActivityLogItem = ({ time, user, action }) => (
    <div className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0">
        <div className="text-xs text-[var(--text-muted)] min-w-[60px]">{time}</div>
        <div className="flex-1">
            <span className="text-xs font-medium text-[var(--text-main)]">{user}</span>
            <span className="text-xs text-[var(--text-secondary)]"> {action}</span>
        </div>
    </div>
);

const Symptom = ({ status, text }) => {
    const icons = {
        error: <XCircle size={16} className="text-danger" />,
        warning: <AlertTriangle size={16} className="text-warning" />,
        success: <CheckCircle size={16} className="text-success" />,
    };
    return (
        <div className="flex items-center gap-3 text-sm text-secondary">
            {icons[status]}
            <span>{text}</span>
        </div>
    );
};

export default IncidentDetail;
