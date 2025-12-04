import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardGraph from '../components/dashboard/new/DashboardGraph';
import SummaryCards from '../components/dashboard/new/SummaryCards';
import DrillDownView from '../components/dashboard/new/DrillDownView';
import { MOCK_DATA } from '../components/dashboard/new/mockData';

// Helper function to generate dates based on period
const generateDateLabels = (period) => {
    const now = new Date();
    const labels = [];
    
    if (period === '1d') {
        // Last 24 hours - hourly data (most recent first)
        for (let i = 0; i < 24; i++) {
            const date = new Date(now);
            date.setHours(now.getHours() - i);
            labels.push(date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }));
        }
    } else if (period === '7d') {
        // Last 7 days - daily data (most recent first)
        for (let i = 0; i < 7; i++) {
            const date = new Date(now);
            date.setDate(now.getDate() - i);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        }
    } else if (period === '30d') {
        // Last 30 days - daily data (most recent first)
        for (let i = 0; i < 30; i++) {
            const date = new Date(now);
            date.setDate(now.getDate() - i);
            labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        }
    }
    
    return labels.reverse(); // Reverse to show oldest to newest for chart display
};

// Helper function to generate history data based on period and metric
const generateHistoryData = (period, metric) => {
    const labels = generateDateLabels(period);
    
    const generators = {
        records: (i, total) => ({
            total: 165000 - (i * 2000) + Math.random() * 3000,
            missing: 1000 + (i * 600) + Math.random() * 500
        }),
        scrapers: (i, total) => ({
            active: 25 - Math.floor(i * 0.3) + Math.floor(Math.random() * 2),
            inactive: 3 + Math.floor(i * 0.3) + Math.floor(Math.random() * 2)
        }),
        runs: (i, total) => ({
            completed: 165 - (i * 3) + Math.floor(Math.random() * 5),
            missed: 3 + (i * 3) + Math.floor(Math.random() * 3)
        }),
        servers: (i, total) => ({
            active: 8,
            inactive: 4
        }),
        sources: (i, total) => ({
            reachable: 17 - Math.floor(i * 0.3),
            unreachable: 1 + Math.floor(i * 0.3)
        }),
        completeness: (i, total) => ({
            avg: Math.max(70, 95 - (i * 1.2) + Math.random() * 2),
            missingFields: Math.floor(500 + (i * 250) + Math.random() * 100)
        }),
        accuracy: (i, total) => ({
            avg: Math.max(75, 97 - (i * 0.8) + Math.random() * 1.5),
            inaccurateRecords: Math.floor(300 + (i * 200) + Math.random() * 100)
        })
    };
    
    const generator = generators[metric] || generators.records;
    
    return labels.map((date, index) => ({
        date,
        ...generator(index, labels.length)
    }));
};

const Dashboard = () => {
    const navigate = useNavigate();
    const [selectedMetric, setSelectedMetric] = useState('records');
    const [selectedPeriod, setSelectedPeriod] = useState('7d');
    const [viewMode, setViewMode] = useState('overview'); // 'overview' or 'drilldown'
    const [drillDownMetric, setDrillDownMetric] = useState(null);

    // Get graph data based on metric and period (Mock logic)
    const getGraphData = () => {
        return generateHistoryData(selectedPeriod, selectedMetric);
    };

    const handleMetricChange = (metric) => {
        setSelectedMetric(metric);
    };

    const handlePeriodChange = (period) => {
        setSelectedPeriod(period);
    };

    const handleViewDetails = (metric) => {
        // Navigate to incidents page if incidents card is clicked
        if (metric === 'incidents') {
            navigate('/incidents');
            return;
        }
        setDrillDownMetric(metric);
        setViewMode('drilldown');
    };

    const handleBackToOverview = () => {
        setViewMode('overview');
        setDrillDownMetric(null);
    };

    return (
        <div className="flex flex-col gap-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-[var(--text-main)] mb-1.5 tracking-tight">Dashboard</h1>
                <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                    {viewMode === 'overview'
                        ? 'Monitor your scraping operations and system health in real-time'
                        : `Deep dive analysis: ${drillDownMetric}`}
                </p>
            </div>

            {viewMode === 'overview' ? (
                <>
                    {/* 1. Summary Cards Grid */}
                    <SummaryCards
                        data={MOCK_DATA}
                        onViewDetails={handleViewDetails}
                    />

                    {/* 2. Interactive Graph Below */}
                    <DashboardGraph
                        metric={selectedMetric}
                        data={getGraphData()}
                        period={selectedPeriod}
                        onPeriodChange={handlePeriodChange}
                        onMetricChange={handleMetricChange}
                    />
                </>
            ) : (
                /* Drill Down View */
                <DrillDownView
                    metric={drillDownMetric}
                    data={MOCK_DATA}
                    onBack={handleBackToOverview}
                />
            )}
        </div>
    );
};

export default Dashboard;