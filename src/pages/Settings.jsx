import React, { useState } from 'react';
import { Save, Bell, Shield, Database, Sliders, Mail, AlertCircle, Info, Check, X, Users, Key, Webhook, Clock, HardDrive, CheckCircle, Server, Plus, Copy, Trash2, Eye, EyeOff } from 'lucide-react';

const Settings = () => {
    const [hasChanges, setHasChanges] = useState(false);
    const [activeTab, setActiveTab] = useState('alerts');
    const [teamMembers, setTeamMembers] = useState([
        { name: 'John Doe', email: 'john@company.com', role: 'Admin' },
        { name: 'Maria Garcia', email: 'maria@company.com', role: 'Developer' },
        { name: 'Sarah Lee', email: 'sarah@company.com', role: 'Viewer' }
    ]);
    const [apiKeys, setApiKeys] = useState([
        { name: 'Production API', key: 'sk_live_...', created: 'Jan 10', visible: false },
        { name: 'Dev Testing', key: 'sk_test_...', created: 'Dec 15', visible: false }
    ]);

    const tabs = [
        { id: 'alerts', label: 'Alert Thresholds', icon: Sliders },
        { id: 'environment', label: 'Environments', icon: Shield },
        { id: 'scrapers', label: 'Scraper Defaults', icon: Database },
        { id: 'quality', label: 'Data Quality', icon: CheckCircle },
        { id: 'retention', label: 'Data Retention', icon: HardDrive },
        { id: 'servers', label: 'Server Alerts', icon: Server },
        { id: 'users', label: 'Users & Access', icon: Users },
        { id: 'api', label: 'API & Webhooks', icon: Key },
        { id: 'notifications', label: 'Notifications', icon: Bell }
    ];

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--text-main)] font-['Outfit']">Settings</h1>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">Configure thresholds, environments, and system preferences</p>
                </div>
                {hasChanges && (
                    <button className="btn btn-primary gap-2 shadow-md hover:shadow-lg transition-shadow">
                        <Save size={18} /> Save All Changes
                    </button>
                )}
            </div>

            {/* Tabs Navigation */}
            <div className="bg-white rounded-xl border border-slate-200 p-2 overflow-x-auto">
                <div className="flex gap-1 min-w-max">
                    {tabs.map(tab => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                                    activeTab === tab.id
                                        ? 'bg-gradient-to-r from-orange-50 to-orange-100 text-[var(--primary)] shadow-sm'
                                        : 'text-[var(--text-secondary)] hover:bg-slate-50 hover:text-[var(--text-main)]'
                                }`}
                            >
                                <Icon size={16} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
                {/* Alert Thresholds */}
                {activeTab === 'alerts' && (
                    <div className="card">
                        <SectionHeader
                            icon={Sliders}
                            title="Alert Thresholds"
                            description="Define when incidents should be triggered"
                            color="orange"
                        />
                        <div className="space-y-6">
                            <SettingItem
                                label="Stale Scraper Alert"
                                description="If a scraper does not run for longer than this, we raise a 'Stale Scraper' incident."
                                example="Example: 6 hours = alert if scraper hasn't run since 09:00"
                            >
                                <div className="flex items-center gap-3">
                                    <input 
                                        type="number" 
                                        defaultValue="6"
                                        onChange={() => setHasChanges(true)}
                                        className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                    <select onChange={() => setHasChanges(true)} className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                                        <option>hours</option>
                                        <option>days</option>
                                    </select>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Volume Drop Alert"
                                description="Compares each run's records to the recent average. Alerts when volume is much lower."
                                example="Example: if average is 1,000 and we get 600 (60%), this triggers"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-[var(--text-secondary)]">Alert if insert count &lt;</span>
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="number" 
                                            defaultValue="70"
                                            onChange={() => setHasChanges(true)}
                                            min="0"
                                            max="100"
                                            className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                        />
                                        <span className="text-sm font-medium">%</span>
                                    </div>
                                    <span className="text-sm text-[var(--text-secondary)]">of average</span>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Error Rate Alert"
                                description="Alerts when too many requests fail during a run."
                                example="Example: >15% of requests return 5xx or timeout"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-[var(--text-secondary)]">Alert if error rate &gt;</span>
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="number" 
                                            defaultValue="15"
                                            onChange={() => setHasChanges(true)}
                                            min="0"
                                            max="100"
                                            className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                        />
                                        <span className="text-sm font-medium">%</span>
                                    </div>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Data Quality Minimum"
                                description="We consider a record 'complete' only if all required fields are present and non-empty."
                                example="Example: If 90 out of 100 records have all required fields, Data Quality = 90%"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-[var(--text-secondary)]">Alert if quality &lt;</span>
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="number" 
                                            defaultValue="80"
                                            onChange={() => setHasChanges(true)}
                                            min="0"
                                            max="100"
                                            className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                        />
                                        <span className="text-sm font-medium">%</span>
                                    </div>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Duplicate Threshold"
                                description="Alert when too many duplicate records are detected within a single run."
                                example="Example: 12% duplicates exceeds 5% threshold"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-[var(--text-secondary)]">Alert if duplicates &gt;</span>
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="number" 
                                            defaultValue="5"
                                            onChange={() => setHasChanges(true)}
                                            min="0"
                                            max="100"
                                            className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                        />
                                        <span className="text-sm font-medium">%</span>
                                    </div>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Technical Date Staleness"
                                description="Alert when the 'last technical date' in destination hasn't updated."
                                example="Example: if technical date stuck at 2025-11-01 for 3+ days"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-[var(--text-secondary)]">Alert if no update for</span>
                                    <input 
                                        type="number" 
                                        defaultValue="3"
                                        onChange={() => setHasChanges(true)}
                                        className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                    <select onChange={() => setHasChanges(true)} className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20">
                                        <option>days</option>
                                        <option>hours</option>
                                    </select>
                                </div>
                            </SettingItem>
                        </div>
                    </div>
                )}

                {/* Environment Configuration */}
                {activeTab === 'environment' && (
                    <div className="card">
                        <SectionHeader
                            icon={Shield}
                            title="Environment Configuration"
                            description="Testing vs Production rules"
                            color="blue"
                        />
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Testing Environment */}
                            <div className="space-y-4 p-5 rounded-xl bg-blue-50/50 border-2 border-blue-200">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold">🧪 TESTING</div>
                                </div>
                                
                                <SettingItem
                                    label="Run Frequency"
                                    description="Shorter intervals help you catch issues quickly while configuring"
                                    compact
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-[var(--text-secondary)]">Every</span>
                                        <input 
                                            type="number" 
                                            defaultValue="2"
                                            onChange={() => setHasChanges(true)}
                                            className="w-16 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                        />
                                        <select onChange={() => setHasChanges(true)} className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                                            <option>hours</option>
                                            <option>minutes</option>
                                        </select>
                                    </div>
                                </SettingItem>

                                <SettingItem
                                    label="Sample Review"
                                    description="In Testing, you usually want to manually spot-check all or most records"
                                    compact
                                >
                                    <select onChange={() => setHasChanges(true)} className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                                        <option>100% of records</option>
                                        <option>50% of records</option>
                                        <option>Custom</option>
                                    </select>
                                </SettingItem>
                            </div>

                            {/* Production Environment */}
                            <div className="space-y-4 p-5 rounded-xl bg-green-50/50 border-2 border-green-200">
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs font-bold">✅ PRODUCTION</div>
                                </div>
                                
                                <SettingItem
                                    label="Run Frequency"
                                    description="Typical schedule for stable scrapers in production"
                                    compact
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-[var(--text-secondary)]">Every</span>
                                        <input 
                                            type="number" 
                                            defaultValue="6"
                                            onChange={() => setHasChanges(true)}
                                            className="w-16 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20"
                                        />
                                        <select onChange={() => setHasChanges(true)} className="px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20">
                                            <option>hours</option>
                                            <option>minutes</option>
                                        </select>
                                    </div>
                                </SettingItem>

                                <SettingItem
                                    label="Sample Review"
                                    description="Production usually runs lighter validation"
                                    compact
                                >
                                    <select onChange={() => setHasChanges(true)} className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20">
                                        <option>10% of records</option>
                                        <option>50% of records</option>
                                        <option>100% of records</option>
                                    </select>
                                </SettingItem>
                            </div>
                        </div>
                    </div>
                )}

                {/* Scraper Defaults */}
                {activeTab === 'scrapers' && (
                    <div className="card">
                        <SectionHeader
                            icon={Database}
                            title="Scraper Defaults"
                            description="Default values for new scrapers"
                            color="purple"
                        />
                        <div className="space-y-6">
                            <SettingItem
                                label="Default Environment"
                                description="New scrapers usually start in Testing"
                            >
                                <div className="flex gap-3">
                                    <label className="flex items-center gap-2 px-4 py-3 rounded-lg border-2 border-blue-200 bg-blue-50 cursor-pointer hover:bg-blue-100 transition-colors">
                                        <input type="radio" name="env" defaultChecked onChange={() => setHasChanges(true)} className="accent-blue-600" />
                                        <span className="text-sm font-medium">🧪 Testing</span>
                                    </label>
                                    <label className="flex items-center gap-2 px-4 py-3 rounded-lg border-2 border-[var(--border)] bg-white cursor-pointer hover:border-green-200 hover:bg-green-50/30 transition-colors">
                                        <input type="radio" name="env" onChange={() => setHasChanges(true)} className="accent-green-600" />
                                        <span className="text-sm font-medium">✅ Production</span>
                                    </label>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Expected Records Per Run"
                                description="We use this range to detect volume anomalies"
                                example="Example: if a run inserts 20 records, that's far below the minimum (100)"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-[var(--text-secondary)]">Min:</span>
                                    <input 
                                        type="number" 
                                        defaultValue="100"
                                        onChange={() => setHasChanges(true)}
                                        className="w-24 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                    <span className="text-sm text-[var(--text-secondary)]">Max:</span>
                                    <input 
                                        type="number" 
                                        defaultValue="500"
                                        onChange={() => setHasChanges(true)}
                                        className="w-24 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                    <span className="text-sm text-[var(--text-secondary)]">records</span>
                                </div>
                            </SettingItem>
                        </div>
                    </div>
                )}

                {/* Data Quality Standards */}
                {activeTab === 'quality' && (
                    <div className="card">
                        <SectionHeader
                            icon={CheckCircle}
                            title="Data Quality Standards"
                            description="Define quality thresholds for validation"
                            color="green"
                        />
                        <div className="space-y-6">
                            <SettingItem
                                label="Completeness Threshold"
                                description="All required fields must be present"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-[var(--text-secondary)]">Minimum:</span>
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="number" 
                                            defaultValue="95"
                                            onChange={() => setHasChanges(true)}
                                            min="0"
                                            max="100"
                                            className="w-20 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                        />
                                        <span className="text-sm font-medium">%</span>
                                    </div>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Accuracy Threshold (by source type)"
                                description="Data must match source website"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                                        <span className="text-sm font-medium text-[var(--text-main)]">PDF sources:</span>
                                        <div className="flex items-center gap-2">
                                            <input 
                                                type="number" 
                                                defaultValue="85"
                                                onChange={() => setHasChanges(true)}
                                                min="0"
                                                max="100"
                                                className="w-16 px-2 py-1.5 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                                        <span className="text-sm font-medium text-[var(--text-main)]">HTML sources:</span>
                                        <div className="flex items-center gap-2">
                                            <input 
                                                type="number" 
                                                defaultValue="95"
                                                onChange={() => setHasChanges(true)}
                                                min="0"
                                                max="100"
                                                className="w-16 px-2 py-1.5 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                                        <span className="text-sm font-medium text-[var(--text-main)]">API sources:</span>
                                        <div className="flex items-center gap-2">
                                            <input 
                                                type="number" 
                                                defaultValue="98"
                                                onChange={() => setHasChanges(true)}
                                                min="0"
                                                max="100"
                                                className="w-16 px-2 py-1.5 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </div>
                                </div>
                            </SettingItem>

                            <SettingItem
                                label="Duplicate Tolerance"
                                description="Already configured in 'Duplicate Threshold' above (5%)"
                            >
                                <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                                    <p className="text-sm text-blue-700">This setting is linked to the Duplicate Threshold in Alert Settings (currently 5%)</p>
                                </div>
                            </SettingItem>
                        </div>
                    </div>
                )}

                {/* Data Retention */}
                {activeTab === 'retention' && (
                    <div className="card">
                        <SectionHeader
                            icon={HardDrive}
                            title="Data Retention"
                            description="How long to keep historical data"
                            color="amber"
                        />
                        <div className="space-y-6">
                            <SettingItem
                                label="Run Logs"
                                description="Execution logs from job runs"
                            >
                                <select onChange={() => setHasChanges(true)} className="px-4 py-2.5 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-48">
                                    <option>90 days ▼</option>
                                    <option>30 days</option>
                                    <option>180 days</option>
                                    <option>1 year</option>
                                </select>
                            </SettingItem>

                            <SettingItem
                                label="Incidents"
                                description="Historical incident records"
                            >
                                <select onChange={() => setHasChanges(true)} className="px-4 py-2.5 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-48">
                                    <option>180 days ▼</option>
                                    <option>90 days</option>
                                    <option>1 year</option>
                                    <option>2 years</option>
                                </select>
                            </SettingItem>

                            <SettingItem
                                label="Historical Metrics (Dashboard data)"
                                description="Performance metrics and statistics"
                            >
                                <select onChange={() => setHasChanges(true)} className="px-4 py-2.5 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 w-48">
                                    <option>1 year ▼</option>
                                    <option>6 months</option>
                                    <option>2 years</option>
                                    <option>Forever</option>
                                </select>
                            </SettingItem>

                            <SettingItem
                                label="Scraped Data in Collections"
                                description="Actual scraped records in database"
                            >
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-[var(--primary)] bg-[var(--primary-light)] cursor-pointer">
                                        <input type="radio" name="scraped-retention" defaultChecked onChange={() => setHasChanges(true)} className="accent-[var(--primary)]" />
                                        <div>
                                            <div className="text-sm font-medium">⭕ Keep forever</div>
                                            <div className="text-xs text-[var(--text-secondary)]">Recommended for production data</div>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-[var(--border)] bg-white cursor-pointer hover:border-[var(--primary)]/30 hover:bg-[var(--primary-light)]/30">
                                        <input type="radio" name="scraped-retention" onChange={() => setHasChanges(true)} className="accent-[var(--primary)]" />
                                        <div className="flex items-center gap-3">
                                            <div className="text-sm font-medium">⭕ Custom:</div>
                                            <input 
                                                type="number" 
                                                defaultValue="365"
                                                className="w-20 px-2 py-1 rounded border border-[var(--border)] text-sm"
                                                onChange={() => setHasChanges(true)}
                                            />
                                            <span className="text-sm">days</span>
                                        </div>
                                    </label>
                                </div>
                                <div className="mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
                                    <p className="text-xs text-amber-700">Note: Longer retention may affect performance</p>
                                </div>
                            </SettingItem>
                        </div>
                    </div>
                )}

                {/* Server Alert Defaults */}
                {activeTab === 'servers' && (
                    <div className="card">
                        <SectionHeader
                            icon={Server}
                            title="Server Alert Defaults"
                            description="Default alert thresholds for all servers"
                            color="slate"
                        />
                        <div className="space-y-6">
                            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                                <p className="text-sm font-medium text-[var(--text-main)] mb-4">Alert when:</p>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" defaultChecked onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <span className="text-sm">☑ Server offline</span>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" defaultChecked onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <div className="flex items-center gap-2 flex-1">
                                            <span className="text-sm">☑ CPU usage &gt;</span>
                                            <input 
                                                type="number" 
                                                defaultValue="90"
                                                onChange={() => setHasChanges(true)}
                                                className="w-16 px-2 py-1 rounded border border-[var(--border)] text-sm"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" defaultChecked onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <div className="flex items-center gap-2 flex-1">
                                            <span className="text-sm">☑ RAM usage &gt;</span>
                                            <input 
                                                type="number" 
                                                defaultValue="85"
                                                onChange={() => setHasChanges(true)}
                                                className="w-16 px-2 py-1 rounded border border-[var(--border)] text-sm"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" defaultChecked onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <div className="flex items-center gap-2 flex-1">
                                            <span className="text-sm">☑ GPU usage &gt;</span>
                                            <input 
                                                type="number" 
                                                defaultValue="95"
                                                onChange={() => setHasChanges(true)}
                                                className="w-16 px-2 py-1 rounded border border-[var(--border)] text-sm"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" defaultChecked onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <div className="flex items-center gap-2 flex-1">
                                            <span className="text-sm">☑ Storage &gt;</span>
                                            <input 
                                                type="number" 
                                                defaultValue="80"
                                                onChange={() => setHasChanges(true)}
                                                className="w-16 px-2 py-1 rounded border border-[var(--border)] text-sm"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input type="checkbox" defaultChecked onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <div className="flex items-center gap-2 flex-1">
                                            <span className="text-sm">☑ Uptime drops below</span>
                                            <input 
                                                type="number" 
                                                defaultValue="95"
                                                onChange={() => setHasChanges(true)}
                                                className="w-16 px-2 py-1 rounded border border-[var(--border)] text-sm"
                                            />
                                            <span className="text-sm">%</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <SettingItem
                                label="Default notification recipients"
                                description="Email addresses to notify for server alerts"
                            >
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <input 
                                            type="email" 
                                            defaultValue="ops@company.com"
                                            onChange={() => setHasChanges(true)}
                                            className="flex-1 px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                        />
                                        <button className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <button className="text-sm text-[var(--primary)] hover:underline font-medium flex items-center gap-1">
                                        <Plus size={14} /> Add Email
                                    </button>
                                </div>
                            </SettingItem>

                            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                                <p className="text-sm text-blue-700">Note: Can be overridden per server</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Users & Access Management */}
                {activeTab === 'users' && (
                    <div className="card">
                        <SectionHeader
                            icon={Users}
                            title="Users & Access"
                            description="Manage team members and permissions"
                            color="indigo"
                        />
                        
                        <div className="mb-6">
                            <h4 className="font-semibold text-[var(--text-main)] mb-4">Team Members</h4>
                            <div className="overflow-x-auto rounded-lg border border-slate-200">
                                <table className="w-full">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">NAME</th>
                                            <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">EMAIL</th>
                                            <th className="px-4 py-3 text-left text-xs font-bold text-[var(--text-main)] uppercase">ROLE</th>
                                            <th className="px-4 py-3 text-right text-xs font-bold text-[var(--text-main)] uppercase">ACTIONS</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200 bg-white">
                                        {teamMembers.map((member, idx) => (
                                            <tr key={idx} className="hover:bg-orange-50/30">
                                                <td className="px-4 py-3 text-sm font-medium">{member.name}</td>
                                                <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{member.email}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                                                        member.role === 'Admin' ? 'bg-purple-100 text-purple-700' :
                                                        member.role === 'Developer' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-slate-100 text-slate-700'
                                                    }`}>
                                                        {member.role}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <button className="text-sm text-[var(--primary)] hover:underline mr-3">[Edit]</button>
                                                    <button className="text-sm text-rose-600 hover:underline">[Remove]</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <button className="mt-4 text-[var(--primary)] hover:underline font-medium flex items-center gap-1 text-sm">
                                [+ Invite User]
                            </button>
                        </div>

                        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                            <h4 className="font-semibold text-[var(--text-main)] mb-3">Roles:</h4>
                            <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                                <div className="flex items-start gap-2">
                                    <span className="font-medium text-[var(--text-main)]">• Admin:</span>
                                    <span>Full access, can manage users</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="font-medium text-[var(--text-main)]">• Developer:</span>
                                    <span>Can edit scrapers, view all data</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="font-medium text-[var(--text-main)]">• Viewer:</span>
                                    <span>Read-only access</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* API Keys & Webhooks */}
                {activeTab === 'api' && (
                    <div className="space-y-6">
                        {/* API Keys Section */}
                        <div className="card">
                            <SectionHeader
                                icon={Key}
                                title="API Keys"
                                description="Generate keys for programmatic access"
                                color="yellow"
                            />
                            
                            <div className="mb-6">
                                <h4 className="font-semibold text-[var(--text-main)] mb-4">Active API Keys</h4>
                                <div className="space-y-3">
                                    {apiKeys.map((key, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-slate-200 bg-slate-50">
                                            <div className="flex-1">
                                                <div className="font-medium text-sm mb-1">{key.name}</div>
                                                <div className="font-mono text-xs text-[var(--text-secondary)]">
                                                    {key.visible ? 'sk_live_1a2b3c4d5e6f7g8h9i0j...' : '••••••••••••••••••••'}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-[var(--text-secondary)]">{key.created}</span>
                                                <button 
                                                    onClick={() => {
                                                        const newKeys = [...apiKeys];
                                                        newKeys[idx].visible = !newKeys[idx].visible;
                                                        setApiKeys(newKeys);
                                                    }}
                                                    className="p-2 hover:bg-slate-200 rounded transition-colors text-xs"
                                                    title={key.visible ? "Hide" : "Show"}
                                                >
                                                    {key.visible ? '[Hide]' : '[Show]'}
                                                </button>
                                                <button className="p-2 hover:bg-slate-200 rounded transition-colors text-xs" title="Copy">
                                                    [Copy]
                                                </button>
                                                <button className="p-2 hover:bg-rose-100 text-rose-600 rounded transition-colors text-xs" title="Revoke">
                                                    [Revoke]
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="mt-4 text-[var(--primary)] hover:underline font-medium flex items-center gap-1 text-sm">
                                    [+ Generate New API Key]
                                </button>
                            </div>

                            <div className="p-5 rounded-xl bg-amber-50 border border-amber-200">
                                <h4 className="font-semibold text-amber-900 mb-2">Rate Limits:</h4>
                                <div className="space-y-1 text-sm text-amber-700">
                                    <div>• Free: 1,000 requests/day</div>
                                    <div>• Premium: Unlimited (coming soon)</div>
                                </div>
                            </div>
                        </div>

                        {/* Webhooks Section */}
                        <div className="card">
                            <SectionHeader
                                icon={Webhook}
                                title="Webhooks"
                                description="Receive notifications via HTTP POST"
                                color="cyan"
                            />
                            
                            <SettingItem
                                label="Webhook URL"
                                description="We'll POST to this endpoint when events occur"
                            >
                                <input 
                                    type="url" 
                                    placeholder="https://your-domain.com/webhook"
                                    onChange={() => setHasChanges(true)}
                                    className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                />
                            </SettingItem>

                            <SettingItem
                                label="Trigger events"
                                description="Select which events should trigger the webhook"
                            >
                                <div className="space-y-2">
                                    <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-orange-50/30 cursor-pointer">
                                        <input type="checkbox" onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <span className="text-sm">☐ Incident created</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-orange-50/30 cursor-pointer">
                                        <input type="checkbox" onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <span className="text-sm">☐ Scraper failed</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-orange-50/30 cursor-pointer">
                                        <input type="checkbox" onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <span className="text-sm">☐ Alert threshold exceeded</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-orange-50/30 cursor-pointer">
                                        <input type="checkbox" onChange={() => setHasChanges(true)} className="w-4 h-4 accent-[var(--primary)]" />
                                        <span className="text-sm">☐ Run completed</span>
                                    </label>
                                </div>
                            </SettingItem>

                            <div className="flex gap-3">
                                <button className="text-[var(--primary)] hover:underline font-medium text-sm">[Test Webhook]</button>
                                <button className="text-[var(--primary)] hover:underline font-medium text-sm">[Save]</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Notifications */}
                {activeTab === 'notifications' && (
                    <div className="card">
                        <SectionHeader
                            icon={Bell}
                            title="Notifications"
                            description="Control where and how often alerts are sent"
                            color="orange"
                        />
                        <div className="space-y-6">
                            {/* Slack Configuration */}
                            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-white border border-[var(--border)] flex items-center justify-center">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" fill="#E01E5A"/>
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="font-medium text-[var(--text-main)]">Slack Integration</div>
                                            <div className="text-xs text-[var(--text-secondary)]">Send real-time alerts to your team</div>
                                        </div>
                                    </div>
                                    <button className="btn btn-sm btn-outline">Configure</button>
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--text-secondary)] block mb-1.5">Channel Name</label>
                                    <input 
                                        type="text"
                                        placeholder="#data-alerts"
                                        onChange={() => setHasChanges(true)}
                                        className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                </div>
                            </div>

                            {/* Email Configuration */}
                            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-white border border-[var(--border)] flex items-center justify-center">
                                            <Mail size={20} className="text-[var(--text-secondary)]" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-[var(--text-main)]">Email Alerts</div>
                                            <div className="text-xs text-[var(--text-secondary)]">Receive incident notifications via email</div>
                                        </div>
                                    </div>
                                    <button className="btn btn-sm btn-outline">Configure</button>
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--text-secondary)] block mb-1.5">Recipients</label>
                                    <input 
                                        type="text"
                                        placeholder="engineering@example.com, alerts@example.com"
                                        onChange={() => setHasChanges(true)}
                                        className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
                                    />
                                </div>
                            </div>

                            {/* Alert Frequency */}
                            <SettingItem
                                label="Alert Frequency"
                                description="Controls how noisy alerts are. You can be more aggressive in Testing, more summarized in Production"
                            >
                                <div className="flex flex-col gap-2">
                                    <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-[var(--primary)] bg-[var(--primary-light)] cursor-pointer">
                                        <input type="radio" name="frequency" defaultChecked onChange={() => setHasChanges(true)} className="accent-[var(--primary)]" />
                                        <div>
                                            <div className="text-sm font-medium">Immediate</div>
                                            <div className="text-xs text-[var(--text-secondary)]">Send each alert as soon as it happens</div>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-[var(--border)] bg-white cursor-pointer hover:border-[var(--primary)]/30 hover:bg-[var(--primary-light)]/30">
                                        <input type="radio" name="frequency" onChange={() => setHasChanges(true)} className="accent-[var(--primary)]" />
                                        <div>
                                            <div className="text-sm font-medium">Hourly Digest</div>
                                            <div className="text-xs text-[var(--text-secondary)]">Group alerts from the last hour into a single email/message</div>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-[var(--border)] bg-white cursor-pointer hover:border-[var(--primary)]/30 hover:bg-[var(--primary-light)]/30">
                                        <input type="radio" name="frequency" onChange={() => setHasChanges(true)} className="accent-[var(--primary)]" />
                                        <div>
                                            <div className="text-sm font-medium">Daily Summary</div>
                                            <div className="text-xs text-[var(--text-secondary)]">One summary per day with all incidents</div>
                                        </div>
                                    </label>
                                </div>
                            </SettingItem>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Reusable Components
const SectionHeader = ({ icon: Icon, title, description, color }) => {
    const colorClasses = {
        orange: 'bg-orange-50 text-[var(--primary)]',
        blue: 'bg-blue-50 text-blue-600',
        purple: 'bg-purple-50 text-purple-600',
        green: 'bg-green-50 text-green-600',
        amber: 'bg-amber-50 text-amber-600',
        slate: 'bg-slate-100 text-slate-600',
        indigo: 'bg-indigo-50 text-indigo-600',
        yellow: 'bg-yellow-50 text-yellow-600',
        cyan: 'bg-cyan-50 text-cyan-600'
    };

    return (
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
            <div className={`w-10 h-10 rounded-xl ${colorClasses[color]} flex items-center justify-center`}>
                <Icon size={20} />
            </div>
            <div>
                <h3 className="font-bold text-[var(--text-main)]">{title}</h3>
                <p className="text-xs text-[var(--text-secondary)]">{description}</p>
            </div>
        </div>
    );
};

const SettingItem = ({ label, description, example, children, compact = false }) => (
    <div className={compact ? "space-y-2" : "space-y-3"}>
        <div>
            <label className="text-sm font-semibold text-[var(--text-main)] block mb-1">{label}</label>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{description}</p>
            {example && (
                <div className="flex items-start gap-2 mt-2 p-2.5 rounded-lg bg-blue-50/50 border border-blue-200">
                    <Info size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700">{example}</p>
                </div>
            )}
        </div>
        <div>{children}</div>
    </div>
);

export default Settings;
