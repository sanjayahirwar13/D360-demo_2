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

// Helper function to generate history data based on period
const generateHistoryData = (period, dataGenerator) => {
    const labels = generateDateLabels(period);
    return labels.map((date, index) => ({
        date,
        ...dataGenerator(index, labels.length)
    }));
};

export const MOCK_DATA = {
    overview: {
        records: {
            current: 147832,
            avg: 168219,
            change: -12,
            new: 3421,
            history: generateHistoryData('7d', (i, total) => ({
                total: 165000 - (i * 2000) + Math.random() * 3000,
                missing: 1000 + (i * 600) + Math.random() * 500
            }))
        },
        scrapers: {
            current: 23,
            total: 28,
            avg: 25,
            change: -8,
            new: 2,
            history: generateHistoryData('7d', (i, total) => ({
                active: 25 - Math.floor(i * 0.3) + Math.floor(Math.random() * 2),
                inactive: 3 + Math.floor(i * 0.3) + Math.floor(Math.random() * 2)
            }))
        },
        runs: {
            current: 142,
            total: 168,
            avg: 165,
            change: -15,
            new: 14,
            history: generateHistoryData('7d', (i, total) => ({
                completed: 165 - (i * 3) + Math.floor(Math.random() * 5),
                missed: 3 + (i * 3) + Math.floor(Math.random() * 3)
            }))
        },
        servers: {
            current: 8,
            total: 12,
            avg: 8,
            change: 0,
            new: 1,
            history: generateHistoryData('7d', (i, total) => ({
                active: 8,
                inactive: 4
            }))
        },
        sources: {
            current: 15,
            total: 18,
            avg: 17,
            change: -11,
            new: 2,
            history: generateHistoryData('7d', (i, total) => ({
                reachable: 17 - Math.floor(i * 0.3),
                unreachable: 1 + Math.floor(i * 0.3)
            }))
        },
        completeness: {
            current: 87,
            avg: 95,
            change: -8,
            new: 98,
            history: generateHistoryData('7d', (i, total) => ({
                avg: 95 - (i * 1.2) + Math.random() * 2,
                missingFields: 500 + (i * 250) + Math.random() * 100
            }))
        },
        accuracy: {
            current: 92,
            avg: 97,
            change: -5,
            new: 94,
            history: generateHistoryData('7d', (i, total) => ({
                avg: 97 - (i * 0.8) + Math.random() * 1.5,
                inaccurateRecords: 300 + (i * 200) + Math.random() * 100
            }))
        }
    },
    drillDown: {
        records: {
            summary: {
                total: 147832,
                avg: 168219,
                change: -12,
                missing: 5100,
                items: [
                    { id: 'amazon-products', name: 'Amazon Products', value: -2100, label: 'records' },
                    { id: 'ebay-listings', name: 'eBay Listings', value: -1800, label: 'records' },
                    { id: 'target-prices', name: 'Target Prices', value: -1200, label: 'records' },
                    { id: 'walmart-inventory', name: 'Walmart Inventory', value: -900, label: 'records' },
                    { id: 'bestbuy-deals', name: 'Best Buy Deals', value: -650, label: 'records' },
                    { id: 'newegg-tech', name: 'Newegg Tech', value: -450, label: 'records' },
                ]
            },
            details: {
                'amazon-products': {
                    name: 'Amazon Products',
                    status: 'Failed',
                    records: 0,
                    expected: 2100,
                    lastSuccess: '3 days ago',
                    issue: "CSS selector '.product-card' not found. Site structure likely changed.",
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'ebay-listings': {
                    name: 'eBay Listings',
                    status: 'Failed',
                    records: 0,
                    expected: 1800,
                    lastSuccess: '2 days ago',
                    issue: "Authentication error. Session expired. Need to refresh API credentials.",
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'target-prices': {
                    name: 'Target Prices',
                    status: 'Failed',
                    records: 0,
                    expected: 1200,
                    lastSuccess: '4 days ago',
                    issue: "Rate limit exceeded. Too many requests. Implement exponential backoff.",
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'walmart-inventory': {
                    name: 'Walmart Inventory',
                    status: 'Failed',
                    records: 0,
                    expected: 900,
                    lastSuccess: '1 day ago',
                    issue: "JSON parsing error. API response format changed. Need schema update.",
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'bestbuy-deals': {
                    name: 'Best Buy Deals',
                    status: 'Failed',
                    records: 0,
                    expected: 650,
                    lastSuccess: '5 days ago',
                    issue: "CAPTCHA detected. Bot protection triggered. IP rotation needed.",
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'newegg-tech': {
                    name: 'Newegg Tech',
                    status: 'Failed',
                    records: 0,
                    expected: 450,
                    lastSuccess: '6 days ago',
                    issue: "Element not found. Dynamic content loading timeout issue.",
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                }
            }
        },
        scrapers: {
            summary: {
                active: 23,
                total: 28,
                avg: 25,
                change: -8,
                items: [
                    { id: 'amazon-products', name: 'Amazon Products', value: '3 days idle' },
                    { id: 'walmart-prices', name: 'Walmart Prices', value: '2 days idle' },
                    { id: 'target-inventory', name: 'Target Inventory', value: '5 days idle' },
                    { id: 'ebay-auctions', name: 'eBay Auctions', value: '1 day idle' },
                    { id: 'bestbuy-stock', name: 'Best Buy Stock', value: '4 days idle' },
                    { id: 'newegg-components', name: 'Newegg Components', value: '7 days idle' },
                    { id: 'etsy-handmade', name: 'Etsy Handmade', value: '2 days idle' },
                    { id: 'aliexpress-global', name: 'AliExpress Global', value: '6 days idle' },
                ]
            },
            details: {
                'amazon-products': {
                    name: 'Amazon Products',
                    status: 'Failed',
                    lastRun: '3 days ago',
                    records: 0,
                    issue: "CSS selector '.product-card' not found. Site structure likely changed.",
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'walmart-prices': {
                    name: 'Walmart Prices',
                    status: 'Failed',
                    lastRun: '2 days ago',
                    records: 0,
                    issue: 'HTTP 403 Forbidden. IP blocked by Cloudflare.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'target-inventory': {
                    name: 'Target Inventory',
                    status: 'Failed',
                    lastRun: '5 days ago',
                    records: 0,
                    issue: 'Connection timeout. Server unreachable.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'ebay-auctions': {
                    name: 'eBay Auctions',
                    status: 'Failed',
                    lastRun: '1 day ago',
                    records: 0,
                    issue: 'API rate limit exceeded. Need to throttle requests.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'bestbuy-stock': {
                    name: 'Best Buy Stock',
                    status: 'Failed',
                    lastRun: '4 days ago',
                    records: 0,
                    issue: 'JavaScript rendering timeout. Page load incomplete.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'newegg-components': {
                    name: 'Newegg Components',
                    status: 'Failed',
                    lastRun: '7 days ago',
                    records: 0,
                    issue: 'Certificate verification failed. SSL handshake error.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'etsy-handmade': {
                    name: 'Etsy Handmade',
                    status: 'Failed',
                    lastRun: '2 days ago',
                    records: 0,
                    issue: 'Memory limit exceeded. Process killed by system.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'aliexpress-global': {
                    name: 'AliExpress Global',
                    status: 'Failed',
                    lastRun: '6 days ago',
                    records: 0,
                    issue: 'Invalid response encoding. Character set mismatch.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                }
            }
        },
        runs: {
            summary: {
                completed: 142,
                total: 168,
                avg: 165,
                change: -15,
                missed: 26,
                items: [
                    { id: 'amazon-products', name: 'Amazon Products', value: '14 missed runs' },
                    { id: 'ebay-listings', name: 'eBay Listings', value: '8 missed runs' },
                    { id: 'walmart-prices', name: 'Walmart Prices', value: '4 missed runs' },
                    { id: 'target-deals', name: 'Target Deals', value: '6 missed runs' },
                    { id: 'bestbuy-electronics', name: 'Best Buy Electronics', value: '5 missed runs' },
                    { id: 'newegg-hardware', name: 'Newegg Hardware', value: '3 missed runs' },
                    { id: 'etsy-crafts', name: 'Etsy Crafts', value: '2 missed runs' },
                    { id: 'shopify-stores', name: 'Shopify Stores', value: '7 missed runs' },
                ]
            },
            details: {
                'amazon-products': {
                    name: 'Amazon Products',
                    expectedRuns: 14,
                    completed: 0,
                    scheduled: 'Every 12 hours',
                    issue: 'Scraper crashed on startup. Selector errors preventing execution.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'ebay-listings': {
                    name: 'eBay Listings',
                    expectedRuns: 8,
                    completed: 0,
                    scheduled: 'Every 6 hours',
                    issue: 'Database connection pool exhausted. Cannot save records.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'walmart-prices': {
                    name: 'Walmart Prices',
                    expectedRuns: 4,
                    completed: 0,
                    scheduled: 'Every 24 hours',
                    issue: 'Proxy authentication failed. Unable to connect.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'target-deals': {
                    name: 'Target Deals',
                    expectedRuns: 6,
                    completed: 0,
                    scheduled: 'Every 8 hours',
                    issue: 'Disk space full. Cannot write temporary files.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'bestbuy-electronics': {
                    name: 'Best Buy Electronics',
                    expectedRuns: 5,
                    completed: 0,
                    scheduled: 'Every 12 hours',
                    issue: 'Browser instance crashed. Memory leak detected.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'newegg-hardware': {
                    name: 'Newegg Hardware',
                    expectedRuns: 3,
                    completed: 0,
                    scheduled: 'Every 24 hours',
                    issue: 'Network unreachable. DNS resolution failed.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'etsy-crafts': {
                    name: 'Etsy Crafts',
                    expectedRuns: 2,
                    completed: 0,
                    scheduled: 'Every 48 hours',
                    issue: 'Dependency conflict. Package version mismatch.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                },
                'shopify-stores': {
                    name: 'Shopify Stores',
                    expectedRuns: 7,
                    completed: 0,
                    scheduled: 'Every 6 hours',
                    issue: 'Worker process killed. Out of memory error.',
                    actions: ['View Full Details', 'Re-run', 'Create Ticket']
                }
            }
        },
        servers: {
            summary: {
                active: 8,
                total: 12,
                avg: 8,
                change: 0,
                items: [
                    { id: 'server-a', name: 'Server-A', value: 'offline 3 days' },
                    { id: 'server-b', name: 'Server-B', value: 'offline 1 day' },
                    { id: 'server-c', name: 'Server-C', value: 'offline 5 days' },
                    { id: 'server-d', name: 'Server-D', value: 'offline 2 days' },
                ]
            },
            details: {
                'server-a': {
                    name: 'Server-A',
                    status: 'Offline',
                    lastSeen: '3 days ago',
                    assignedScrapers: 5,
                    issue: 'Server unreachable. Network timeout. No heartbeat received.',
                    affected: ['Amazon Products', 'eBay Listings', 'Target Prices'],
                    actions: ['Ping Server', 'Reassign Scrapers', 'Alert Ops']
                },
                'server-b': {
                    name: 'Server-B',
                    status: 'Offline',
                    lastSeen: '1 day ago',
                    assignedScrapers: 3,
                    issue: 'Hardware failure detected. Disk I/O errors.',
                    affected: ['Walmart Prices', 'Best Buy Stock'],
                    actions: ['Ping Server', 'Reassign Scrapers', 'Alert Ops']
                },
                'server-c': {
                    name: 'Server-C',
                    status: 'Offline',
                    lastSeen: '5 days ago',
                    assignedScrapers: 7,
                    issue: 'System update pending. Scheduled maintenance overdue.',
                    affected: ['Newegg Tech', 'Etsy Crafts', 'Shopify Stores'],
                    actions: ['Ping Server', 'Reassign Scrapers', 'Alert Ops']
                },
                'server-d': {
                    name: 'Server-D',
                    status: 'Offline',
                    lastSeen: '2 days ago',
                    assignedScrapers: 4,
                    issue: 'Power outage in datacenter. UPS battery depleted.',
                    affected: ['AliExpress Global', 'Wayfair Home'],
                    actions: ['Ping Server', 'Reassign Scrapers', 'Alert Ops']
                }
            }
        },
        sources: {
            summary: {
                reachable: 15,
                total: 18,
                avg: 17,
                change: -11,
                items: [
                    { id: 'amazon.com', name: 'amazon.com', value: 'blocked 2 days' },
                    { id: 'target.com', name: 'target.com', value: 'down 1 day' },
                    { id: 'walmart.com', name: 'walmart.com', value: 'structure changed' },
                    { id: 'ebay.com', name: 'ebay.com', value: 'api deprecated' },
                    { id: 'bestbuy.com', name: 'bestbuy.com', value: 'rate limited' },
                    { id: 'newegg.com', name: 'newegg.com', value: 'SSL error' },
                    { id: 'etsy.com', name: 'etsy.com', value: 'captcha' },
                    { id: 'aliexpress.com', name: 'aliexpress.com', value: 'geo-blocked' },
                ]
            },
            details: {
                'amazon.com': {
                    name: 'amazon.com',
                    status: 'Unreachable',
                    lastAccessible: '2 days ago',
                    usedBy: '4 scrapers',
                    issue: 'HTTP 403 Forbidden. Bot detection triggered. IP address blocked.',
                    affected: ['Amazon Products', 'Amazon Deals', 'Amazon Reviews'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                },
                'target.com': {
                    name: 'target.com',
                    status: 'Unreachable',
                    lastAccessible: '1 day ago',
                    usedBy: '3 scrapers',
                    issue: 'HTTP 503 Service Unavailable. Server maintenance or outage.',
                    affected: ['Target Prices', 'Target Inventory', 'Target Products'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                },
                'walmart.com': {
                    name: 'walmart.com',
                    status: 'Unreachable',
                    lastAccessible: '12 hours ago',
                    usedBy: '5 scrapers',
                    issue: 'DOM structure changed. Selectors no longer valid.',
                    affected: ['Walmart Prices', 'Walmart Stock', 'Walmart Deals'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                },
                'ebay.com': {
                    name: 'ebay.com',
                    status: 'Unreachable',
                    lastAccessible: '3 days ago',
                    usedBy: '2 scrapers',
                    issue: 'API v1 deprecated. Migration to v2 required.',
                    affected: ['eBay Listings', 'eBay Auctions'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                },
                'bestbuy.com': {
                    name: 'bestbuy.com',
                    status: 'Unreachable',
                    lastAccessible: '4 days ago',
                    usedBy: '3 scrapers',
                    issue: 'Rate limit exceeded. 429 Too Many Requests.',
                    affected: ['Best Buy Electronics', 'Best Buy Deals', 'Best Buy Stock'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                },
                'newegg.com': {
                    name: 'newegg.com',
                    status: 'Unreachable',
                    lastAccessible: '5 days ago',
                    usedBy: '2 scrapers',
                    issue: 'SSL certificate expired. Handshake failed.',
                    affected: ['Newegg Tech', 'Newegg Components'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                },
                'etsy.com': {
                    name: 'etsy.com',
                    status: 'Unreachable',
                    lastAccessible: '2 days ago',
                    usedBy: '2 scrapers',
                    issue: 'CAPTCHA challenge detected. Human verification required.',
                    affected: ['Etsy Handmade', 'Etsy Crafts'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                },
                'aliexpress.com': {
                    name: 'aliexpress.com',
                    status: 'Unreachable',
                    lastAccessible: '6 days ago',
                    usedBy: '1 scraper',
                    issue: 'Geographic restriction. Content not available in this region.',
                    affected: ['AliExpress Global'],
                    actions: ['Test Now', 'View in Browser', 'Create Ticket']
                }
            }
        },
        completeness: {
            summary: {
                avg: 87,
                target: 95,
                change: -8,
                missingFieldsTotal: 2341,
                items: [
                    { id: 'amazon-products', name: 'Amazon Products', value: '78% complete' },
                    { id: 'ebay-listings', name: 'eBay Listings', value: '82% complete' },
                    { id: 'walmart-prices', name: 'Walmart Prices', value: '85% complete' },
                    { id: 'target-deals', name: 'Target Deals', value: '80% complete' },
                    { id: 'bestbuy-electronics', name: 'Best Buy Electronics', value: '83% complete' },
                    { id: 'newegg-hardware', name: 'Newegg Hardware', value: '79% complete' },
                    { id: 'etsy-crafts', name: 'Etsy Crafts', value: '86% complete' },
                    { id: 'shopify-stores', name: 'Shopify Stores', value: '81% complete' },
                ]
            },
            details: {
                'amazon-products': {
                    name: 'Amazon Products',
                    completeness: '78%',
                    recordsAnalyzed: 1247,
                    incompleteRecords: 274,
                    missingFields: [
                        { field: 'price', count: 185, pct: '15%' },
                        { field: 'rating', count: 89, pct: '7%' },
                        { field: 'availability', count: 124, pct: '10%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c1d...',
                            mongo: { title: 'Wireless Mouse', price: null, rating: 4.5, availability: 'In Stock' },
                            web: { price: '$24.99' }
                        },
                        {
                            id: '5f8a3b2c1e...',
                            mongo: { title: 'USB Cable', price: null, rating: null, availability: 'In Stock' },
                            web: { price: '$15.49', rating: '3.8 stars' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'ebay-listings': {
                    name: 'eBay Listings',
                    completeness: '82%',
                    recordsAnalyzed: 980,
                    incompleteRecords: 176,
                    missingFields: [
                        { field: 'seller_rating', count: 98, pct: '10%' },
                        { field: 'shipping_cost', count: 78, pct: '8%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c2a...',
                            mongo: { title: 'Vintage Watch', price: '$150', seller_rating: null, shipping_cost: 'Free' },
                            web: { seller_rating: '98.5%' }
                        },
                        {
                            id: '5f8a3b2c2b...',
                            mongo: { title: 'Collectible Coin', price: '$45', seller_rating: null, shipping_cost: null },
                            web: { seller_rating: '99.2%', shipping_cost: '$5.99' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'walmart-prices': {
                    name: 'Walmart Prices',
                    completeness: '85%',
                    recordsAnalyzed: 1523,
                    incompleteRecords: 229,
                    missingFields: [
                        { field: 'brand', count: 152, pct: '10%' },
                        { field: 'stock_count', count: 77, pct: '5%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c3c...',
                            mongo: { title: 'Coffee Maker', price: '$89.99', brand: null, stock_count: 45 },
                            web: { brand: 'Hamilton Beach' }
                        },
                        {
                            id: '5f8a3b2c3d...',
                            mongo: { title: 'Toaster', price: '$29.99', brand: null, stock_count: null },
                            web: { brand: 'Black & Decker', stock_count: '12' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'target-deals': {
                    name: 'Target Deals',
                    completeness: '80%',
                    recordsAnalyzed: 856,
                    incompleteRecords: 171,
                    missingFields: [
                        { field: 'discount_pct', count: 102, pct: '12%' },
                        { field: 'end_date', count: 69, pct: '8%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c4e...',
                            mongo: { title: 'Kitchen Set', price: '$199', discount_pct: null, end_date: '2024-12-31' },
                            web: { discount_pct: '25%' }
                        },
                        {
                            id: '5f8a3b2c4f...',
                            mongo: { title: 'Bedding Set', price: '$79', discount_pct: null, end_date: null },
                            web: { discount_pct: '30%', end_date: '2024-12-25' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'bestbuy-electronics': {
                    name: 'Best Buy Electronics',
                    completeness: '83%',
                    recordsAnalyzed: 1105,
                    incompleteRecords: 188,
                    missingFields: [
                        { field: 'warranty', count: 112, pct: '10%' },
                        { field: 'model_number', count: 76, pct: '7%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c5g...',
                            mongo: { title: 'Laptop', price: '$899', warranty: null, model_number: 'HP-15-XY' },
                            web: { warranty: '1 year' }
                        },
                        {
                            id: '5f8a3b2c5h...',
                            mongo: { title: 'TV', price: '$599', warranty: null, model_number: null },
                            web: { warranty: '2 years', model_number: 'SAM-55-4K' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'newegg-hardware': {
                    name: 'Newegg Hardware',
                    completeness: '79%',
                    recordsAnalyzed: 743,
                    incompleteRecords: 156,
                    missingFields: [
                        { field: 'specifications', count: 95, pct: '13%' },
                        { field: 'compatibility', count: 61, pct: '8%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c6i...',
                            mongo: { title: 'Graphics Card', price: '$499', specifications: null, compatibility: 'PCIe 4.0' },
                            web: { specifications: '8GB GDDR6' }
                        },
                        {
                            id: '5f8a3b2c6j...',
                            mongo: { title: 'SSD', price: '$129', specifications: null, compatibility: null },
                            web: { specifications: '1TB NVMe', compatibility: 'M.2' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'etsy-crafts': {
                    name: 'Etsy Crafts',
                    completeness: '86%',
                    recordsAnalyzed: 624,
                    incompleteRecords: 87,
                    missingFields: [
                        { field: 'materials', count: 52, pct: '8%' },
                        { field: 'dimensions', count: 35, pct: '6%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c7k...',
                            mongo: { title: 'Handmade Mug', price: '$25', materials: null, dimensions: '4"x3"' },
                            web: { materials: 'Ceramic, Glaze' }
                        },
                        {
                            id: '5f8a3b2c7l...',
                            mongo: { title: 'Knitted Scarf', price: '$35', materials: null, dimensions: null },
                            web: { materials: 'Wool, Cotton', dimensions: '60"x8"' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'shopify-stores': {
                    name: 'Shopify Stores',
                    completeness: '81%',
                    recordsAnalyzed: 1432,
                    incompleteRecords: 272,
                    missingFields: [
                        { field: 'vendor', count: 172, pct: '12%' },
                        { field: 'tags', count: 100, pct: '7%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c8m...',
                            mongo: { title: 'T-Shirt', price: '$19.99', vendor: null, tags: 'clothing, summer' },
                            web: { vendor: 'FashionCo' }
                        },
                        {
                            id: '5f8a3b2c8n...',
                            mongo: { title: 'Sneakers', price: '$79.99', vendor: null, tags: null },
                            web: { vendor: 'SportWear', tags: 'shoes, sports, running' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                }
            }
        },
        accuracy: {
            summary: {
                avg: 92,
                target: 97,
                change: -5,
                inaccurateRecordsTotal: 1847,
                items: [
                    { id: 'ebay-listings', name: 'eBay Listings', value: '88% accurate' },
                    { id: 'walmart-prices', name: 'Walmart Prices', value: '91% accurate' },
                    { id: 'amazon-products', name: 'Amazon Products', value: '89% accurate' },
                    { id: 'target-deals', name: 'Target Deals', value: '90% accurate' },
                    { id: 'bestbuy-electronics', name: 'Best Buy Electronics', value: '92% accurate' },
                    { id: 'newegg-hardware', name: 'Newegg Hardware', value: '87% accurate' },
                    { id: 'etsy-crafts', name: 'Etsy Crafts', value: '93% accurate' },
                    { id: 'shopify-stores', name: 'Shopify Stores', value: '90% accurate' },
                ]
            },
            details: {
                'ebay-listings': {
                    name: 'eBay Listings',
                    accuracy: '88%',
                    recordsAnalyzed: 1850,
                    inaccurateRecords: 222,
                    inaccurateFields: [
                        { field: 'price', count: 148, pct: '8%' },
                        { field: 'title', count: 74, pct: '4%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c1a...',
                            mongo: { title: 'Watch', price: '$150', condition: 'Used' },
                            web: { title: 'Vintage Rolex Watch', price: '$149.99' }
                        },
                        {
                            id: '5f8a3b2c1b...',
                            mongo: { title: 'Coin', price: '$50', condition: 'New' },
                            web: { title: 'Rare Gold Coin', price: '$49.95' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'walmart-prices': {
                    name: 'Walmart Prices',
                    accuracy: '91%',
                    recordsAnalyzed: 2100,
                    inaccurateRecords: 189,
                    inaccurateFields: [
                        { field: 'price', count: 142, pct: '7%' },
                        { field: 'title', count: 47, pct: '2%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c1f...',
                            mongo: { title: 'TV', price: '$500', brand: 'Samsung' },
                            web: { title: 'Samsung 55" 4K TV', price: '$499.99' }
                        },
                        {
                            id: '5f8a3b2c20...',
                            mongo: { title: 'Laptop', price: '$800', brand: 'HP' },
                            web: { title: 'HP 15.6" Laptop', price: '$799.99' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'amazon-products': {
                    name: 'Amazon Products',
                    accuracy: '89%',
                    recordsAnalyzed: 1670,
                    inaccurateRecords: 184,
                    inaccurateFields: [
                        { field: 'description', count: 123, pct: '7%' },
                        { field: 'price', count: 61, pct: '4%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c2c...',
                            mongo: { title: 'Mouse', price: '$25', description: 'Wireless' },
                            web: { title: 'Logitech Wireless Mouse', price: '$24.99', description: 'Wireless Optical Mouse' }
                        },
                        {
                            id: '5f8a3b2c2d...',
                            mongo: { title: 'Keyboard', price: '$45', description: 'Mechanical' },
                            web: { title: 'Mechanical Gaming Keyboard', price: '$44.99', description: 'RGB Mechanical Keyboard' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'target-deals': {
                    name: 'Target Deals',
                    accuracy: '90%',
                    recordsAnalyzed: 1245,
                    inaccurateRecords: 125,
                    inaccurateFields: [
                        { field: 'price', count: 87, pct: '7%' },
                        { field: 'discount', count: 38, pct: '3%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c3e...',
                            mongo: { title: 'Kitchen Set', price: '$200', discount: '25%' },
                            web: { title: '10-Piece Kitchen Set', price: '$199.99', discount: '25%' }
                        },
                        {
                            id: '5f8a3b2c3f...',
                            mongo: { title: 'Bedding', price: '$80', discount: '30%' },
                            web: { title: 'Queen Size Bedding Set', price: '$79.99', discount: '30%' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'bestbuy-electronics': {
                    name: 'Best Buy Electronics',
                    accuracy: '92%',
                    recordsAnalyzed: 1890,
                    inaccurateRecords: 151,
                    inaccurateFields: [
                        { field: 'model', count: 98, pct: '5%' },
                        { field: 'price', count: 53, pct: '3%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c4g...',
                            mongo: { title: 'Laptop', price: '$900', model: 'HP-15' },
                            web: { title: 'HP 15.6" Laptop', price: '$899.99', model: 'HP-15-DY' }
                        },
                        {
                            id: '5f8a3b2c4h...',
                            mongo: { title: 'TV', price: '$600', model: 'SAM-55' },
                            web: { title: 'Samsung 55" Smart TV', price: '$599.99', model: 'SAM-55-4K' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'newegg-hardware': {
                    name: 'Newegg Hardware',
                    accuracy: '87%',
                    recordsAnalyzed: 1320,
                    inaccurateRecords: 172,
                    inaccurateFields: [
                        { field: 'specs', count: 115, pct: '9%' },
                        { field: 'price', count: 57, pct: '4%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c5i...',
                            mongo: { title: 'GPU', price: '$500', specs: '8GB' },
                            web: { title: 'NVIDIA RTX 3070', price: '$499.99', specs: '8GB GDDR6' }
                        },
                        {
                            id: '5f8a3b2c5j...',
                            mongo: { title: 'SSD', price: '$130', specs: '1TB' },
                            web: { title: 'Samsung 1TB NVMe SSD', price: '$129.99', specs: '1TB NVMe PCIe 4.0' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'etsy-crafts': {
                    name: 'Etsy Crafts',
                    accuracy: '93%',
                    recordsAnalyzed: 980,
                    inaccurateRecords: 69,
                    inaccurateFields: [
                        { field: 'materials', count: 45, pct: '5%' },
                        { field: 'dimensions', count: 24, pct: '2%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c6k...',
                            mongo: { title: 'Mug', price: '$25', materials: 'Ceramic' },
                            web: { title: 'Handmade Ceramic Mug', price: '$24.99', materials: 'Glazed Ceramic' }
                        },
                        {
                            id: '5f8a3b2c6l...',
                            mongo: { title: 'Scarf', price: '$35', materials: 'Wool' },
                            web: { title: 'Knitted Wool Scarf', price: '$34.99', materials: 'Merino Wool' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                },
                'shopify-stores': {
                    name: 'Shopify Stores',
                    accuracy: '90%',
                    recordsAnalyzed: 2240,
                    inaccurateRecords: 224,
                    inaccurateFields: [
                        { field: 'price', count: 156, pct: '7%' },
                        { field: 'title', count: 68, pct: '3%' },
                    ],
                    sampleRecords: [
                        {
                            id: '5f8a3b2c7m...',
                            mongo: { title: 'Shirt', price: '$20', size: 'M' },
                            web: { title: 'Cotton T-Shirt', price: '$19.99', size: 'Medium' }
                        },
                        {
                            id: '5f8a3b2c7n...',
                            mongo: { title: 'Shoes', price: '$80', size: '10' },
                            web: { title: 'Running Sneakers', price: '$79.99', size: '10 US' }
                        }
                    ],
                    actions: ['View Full Details', 'Export Data', 'Create Ticket']
                }
            }
        }
    }
};
