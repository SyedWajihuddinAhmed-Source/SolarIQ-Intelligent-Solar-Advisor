const state = {
    view: 'home', // home, calculator, summary, packages, customize, user-info, login, signup
    activeCategoryId: 'ac', // Default category
    isLoggedIn: false,
    user: JSON.parse(localStorage.getItem('solariq_session') || 'null'),
    accounts: JSON.parse(localStorage.getItem('solariq_accounts') || '[]'),
    
    // Categorized Appliances Data v2.0
    categories: [
        {
            id: 'ac',
            name: 'Air Conditioners',
            icon: '❄️',
            feather: 'thermometer',
            appliances: [
                {
                    id: 'ac-1ton',
                    name: '1 Ton AC',
                    description: 'Ideal for rooms up to 150 sq. ft.',
                    options: [
                        { name: 'Standard AC', watts: 1500, count: 0, hours: 0 },
                        { name: 'Inverter AC', watts: 900, count: 0, hours: 0, efficient: true }
                    ]
                },
                {
                    id: 'ac-1.5ton',
                    name: '1.5 Ton AC',
                    description: 'Suitable for medium-sized bedrooms.',
                    options: [
                        { name: 'Standard AC', watts: 2000, count: 0, hours: 0 },
                        { name: 'Inverter AC', watts: 1200, count: 0, hours: 0, efficient: true }
                    ]
                },
                {
                    id: 'ac-2ton',
                    name: '2 Ton AC',
                    description: 'Best for large drawing rooms/lounges.',
                    options: [
                        { name: 'Standard AC', watts: 2500, count: 0, hours: 0 },
                        { name: 'Inverter AC', watts: 1500, count: 0, hours: 0, efficient: true }
                    ]
                }
            ]
        },
        {
            id: 'fans',
            name: 'Fans',
            icon: '🌀',
            feather: 'wind',
            appliances: [
                {
                    id: 'fan-ceiling',
                    name: 'Ceiling Fan',
                    description: 'Standard 56" ceiling fan.',
                    options: [
                        { name: 'Standard Fan', watts: 80, count: 0, hours: 0 },
                        { name: 'BLDC Fan', watts: 30, count: 0, hours: 0, efficient: true }
                    ]
                },
                {
                    id: 'fan-bracket',
                    name: 'Bracket Fan',
                    description: 'Wall-mounted directional fan.',
                    options: [
                        { name: 'Standard Fan', watts: 80, count: 0, hours: 0 },
                        { name: 'Efficient', watts: 60, count: 0, hours: 0, efficient: true },
                        { name: 'BLDC (30W)', watts: 30, count: 0, hours: 0, efficient: true }
                    ]
                },
                {
                    id: 'fan-pedestal',
                    name: 'Pedestal Fan',
                    description: 'Portable standing fan.',
                    options: [
                        { name: 'Standard Fan', watts: 90, count: 0, hours: 0 },
                        { name: 'BLDC Fan', watts: 50, count: 0, hours: 0, efficient: true }
                    ]
                }
            ]
        },
        {
            id: 'kitchen',
            name: 'Kitchen Appliances',
            icon: '🍳',
            feather: 'coffee',
            appliances: [
                {
                    id: 'kettle',
                    name: 'Electric Kettle',
                    description: 'High power for rapid boiling.',
                    options: [
                        { name: 'Standard', watts: 1500, count: 0, hours: 0 },
                        { name: 'Efficient', watts: 1200, count: 0, hours: 0, efficient: true }
                    ]
                },
                {
                    id: 'microwave',
                    name: 'Microwave',
                    description: 'Common kitchen heating appliance.',
                    options: [
                        { name: 'Standard', watts: 2000, count: 0, hours: 0 }
                    ]
                },
                {
                    id: 'fridge-double',
                    name: 'Double Door Fridge',
                    description: '24/7 cooling for large households.',
                    options: [
                        { name: 'Standard', watts: 200, count: 0, hours: 0 },
                        { name: 'Inverter', watts: 123, count: 0, hours: 0, efficient: true }
                    ]
                }
            ]
        },
        {
            id: 'office',
            name: 'Office Equipment',
            icon: '💻',
            feather: 'monitor',
            appliances: [
                {
                    id: 'pc',
                    name: 'Desktop PC',
                    description: 'Workstation for office or gaming.',
                    options: [
                        { name: 'Standard PC', watts: 250, count: 0, hours: 0 }
                    ]
                },
                {
                    id: 'laptop',
                    name: 'Laptop',
                    description: 'Energy-efficient portable computing.',
                    options: [
                        { name: 'Standard Laptop', watts: 50, count: 0, hours: 0 }
                    ]
                }
            ]
        },
        {
            id: 'home',
            name: 'Home Appliances',
            icon: '🏠',
            feather: 'home',
            appliances: [
                {
                    id: 'washing',
                    name: 'Washing Machine',
                    description: 'Common household laundry device.',
                    options: [
                        { name: 'Standard', watts: 900, count: 0, hours: 0 }
                    ]
                },
                {
                    id: 'water-motor',
                    name: 'Water Motor',
                    description: 'Pumping water to roof tanks.',
                    options: [
                        { name: 'Standard (1 HP)', watts: 750, count: 0, hours: 0 },
                        { name: 'Efficient DC', watts: 165, count: 0, hours: 0, efficient: true }
                    ]
                },
                {
                    id: 'iron',
                    name: 'Electric Iron',
                    description: 'Heavy heating device.',
                    options: [
                        { name: 'Standard', watts: 1020, count: 0, hours: 0 }
                    ]
                },
                {
                    id: 'led-tv',
                    name: 'LED TV',
                    description: 'Energy-efficient entertainment display.',
                    options: [
                        { name: '32 Inch', watts: 50, count: 0, hours: 0 },
                        { name: '40 Inch', watts: 70, count: 0, hours: 0 },
                        { name: '44 Inch', watts: 90, count: 0, hours: 0 },
                        { name: '55 Inch', watts: 120, count: 0, hours: 0 }
                    ]
                },
                {
                    id: 'geyser',
                    name: 'Electric Geyser',
                    description: 'Water heating solution for baths and kitchen.',
                    options: [
                        { name: 'Standard', watts: 2000, count: 0, hours: 0 }
                    ]
                }
            ]
        },
        {
            id: 'lights',
            name: 'Lights',
            icon: '💡',
            feather: 'sun',
            appliances: [
                {
                    id: 'led-bulb',
                    name: 'LED Bulb',
                    description: 'Standard energy-efficient LED bulb.',
                    options: [
                        { name: '7 Watt', watts: 7, count: 0, hours: 0 },
                        { name: '12 Watt', watts: 12, count: 0, hours: 0 },
                        { name: '24 Watt', watts: 24, count: 0, hours: 0 }
                    ]
                },
                {
                    id: 'tube-light',
                    name: 'Tube Light',
                    description: 'Linear LED tube light.',
                    options: [
                        { name: 'LED Tube', watts: 18, count: 0, hours: 0 }
                    ]
                }
            ]
        }
    ],

    selectedPackage: null,
    panels: 10,
    inverterType: 'hybrid', // default choice
    inverterSize: 5, // default kW
    selectedInstaller: null, // NEW: Nizam Energy, Pak Solar etc.
    installerViewMode: 'proposal', // 'proposal' or 'direct'
    userInfo: { name: '', city: '', phone: '' },
    expandedAppliance: null
};

// Global Configuration
const CONFIG = {
    panelWattage: 550, // Individual monocrystalline panel wattage
    panelPrice: 15500,
    inverterPrices: {
        'on-grid': { 3: 105000, 5: 165000, 10: 285000, 15: 420000 },
        'hybrid': { 3: 175000, 5: 245000, 10: 425000, 15: 625000 }
    },
    materialBasePrice: 45000 // Base for small systems
};

const PACKAGE_DATA = {
    basic: {
        name: 'Basic',
        desc: 'Ideal for small homes & energy savings.',
        battery: 'Tubular Battery (High Capacity)',
        warranty: '1 Year System Warranty',
        maintenance: '1 Year Free maintenance',
        features: ['Standard Mono Panels', 'Lower Cost System', 'Basic Structure', 'Essential Protection']
    },
    standard: {
        name: 'Standard',
        desc: 'Ideal for medium homes with battery backup.',
        battery: 'Lithium Battery (Medium Range)',
        warranty: '2 Years System Warranty',
        maintenance: '2 Years Free maintenance',
        features: ['High-Efficiency Panels', 'Hybrid Support', 'Premium Structure', 'Smart Monitoring App']
    },
    premium: {
        name: 'Premium',
        desc: 'Advanced energy independence for large homes.',
        battery: 'Premium High-Cycle Lithium',
        warranty: '5 Years System Warranty',
        maintenance: '5 Years Free maintenance',
        features: ['Top-Tier Tier 1 Panels', 'Premium Hybrid Inverter', 'Heavy Duty Structure', 'AI Monitoring System']
    }
};

if (state.user) state.isLoggedIn = true;

// Utilities
const calculateDailyUsage = () => {
    let totalKwh = 0;
    state.categories.forEach(cat => {
        cat.appliances.forEach(app => {
            app.options.forEach(opt => {
                totalKwh += (opt.watts * opt.count * opt.hours) / 1000;
            });
        });
    });
    return totalKwh;
};

const calculateTotalWatts = () => {
    let totalWatts = 0;
    state.categories.forEach(cat => {
        cat.appliances.forEach(app => {
            app.options.forEach(opt => {
                if (opt.count > 0) totalWatts += (opt.watts * opt.count);
            });
        });
    });
    return totalWatts;
};

const getCategoryUsage = (categoryId) => {
    const cat = state.categories.find(c => c.id === categoryId);
    let kwh = 0;
    cat.appliances.forEach(app => {
        app.options.forEach(opt => {
            kwh += (opt.watts * opt.count * opt.hours) / 1000;
        });
    });
    return kwh;
};

// Navigation
const navigateTo = (view) => {
    state.view = view;
    render();
};

// Render Logic
const render = () => {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = ''; // Clear current content

    const viewContainer = document.createElement('div');
    viewContainer.className = 'view-section active';

    switch (state.view) {
        case 'home':
            viewContainer.innerHTML = renderHome();
            break;
        case 'calculator':
            viewContainer.innerHTML = renderCalculator();
            setTimeout(attachCalculatorEvents, 0);
            break;
        case 'packages':
            viewContainer.innerHTML = renderPackages();
            setTimeout(attachPackageEvents, 0);
            setTimeout(renderLoadCharts, 0);
            break;
        case 'customize':
            viewContainer.innerHTML = renderCustomize();
            setTimeout(attachCustomizeEvents, 0);
            break;
        case 'user-info':
            viewContainer.innerHTML = renderUserInfo();
            setTimeout(attachUserEvents, 0);
            break;
        case 'installers':
            viewContainer.innerHTML = renderInstallers();
            break;
        case 'installer-entrance':
            viewContainer.innerHTML = renderInstallerEntrance();
            break;
        case 'login':
            viewContainer.innerHTML = renderLogin();
            setTimeout(attachLoginEvents, 0);
            break;
        case 'signup':
            viewContainer.innerHTML = renderSignup();
            setTimeout(attachSignupEvents, 0);
            break;
        case 'report':
            viewContainer.innerHTML = renderReport();
            break;
        default:
            viewContainer.innerHTML = renderHome();
    }

    mainContent.appendChild(viewContainer);
    feather.replace(); 
    
    renderNavbar();
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.nav === state.view || (state.view === 'home' && link.dataset.nav === 'home')) {
            link.classList.add('active');
        }
    });
};

/* --- Templates --- */

const renderHome = () => `
    <div class="mx-auto text-center" style="max-width: 1000px; padding: 4rem 1rem;">
        <div class="hero-section mb-8">
            <h1 class="heading-xl">Your Smart Journey to <span class="text-orange">Clean Energy</span></h1>
            <p class="subtitle">Calculate your energy needs, compare packages, and connect with top installers.</p>
            <div class="mt-8">
                <button class="btn btn-primary btn-lg" style="padding: 1rem 2.5rem; font-size: 1.125rem;" onclick="navigateTo('calculator')">Start Calculator</button>
            </div>
        </div>

        <div class="features-section" style="margin-top: 6rem; padding-top: 4rem; border-top: 1px solid var(--border-color);">
            <h2 class="heading-lg">Why Choose SolarIQ?</h2>
            <p class="subtitle">We make going solar simple, affordable, and efficient with our intelligent advisory platform.</p>
            
            <div class="grid grid-cols-4 gap-8 mt-8">
                <div class="card text-center">
                    <div class="icon-circle mb-4 mx-auto">
                        <i data-feather="zap"></i>
                    </div>
                    <h3 class="heading-md" style="font-size: 1.125rem; margin-bottom: 0.75rem;">Smart Load Analysis</h3>
                    <p class="text-secondary" style="font-size: 0.875rem;">AI-powered calculation of your exact energy needs based on your appliances.</p>
                </div>

                <div class="card text-center">
                    <div class="icon-circle mb-4 mx-auto">
                        <i data-feather="trending-down"></i>
                    </div>
                    <h3 class="heading-md" style="font-size: 1.125rem; margin-bottom: 0.75rem;">Cost Savings</h3>
                    <p class="text-secondary" style="font-size: 0.875rem;">Save up to 90% on electricity bills with our optimized solar recommendations.</p>
                </div>

                <div class="card text-center">
                    <div class="icon-circle mb-4 mx-auto">
                        <i data-feather="shield"></i>
                    </div>
                    <h3 class="heading-md" style="font-size: 1.125rem; margin-bottom: 1rem;">Verified Installers</h3>
                    <p class="text-secondary" style="font-size: 0.875rem;">Connect with certified, rated installers in your area for worry-free installation.</p>
                </div>

                <div class="card text-center">
                    <div class="icon-circle mb-4 mx-auto">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 2 8a7 7 0 0 1-7 7 7 7 0 0 1-3 3z"></path><path d="M11 20l4-4"></path></svg>
                    </div>
                    <h3 class="heading-md" style="font-size: 1.125rem; margin-bottom: 1rem;">Eco-Friendly</h3>
                    <p class="text-secondary" style="font-size: 0.875rem;">Reduce your carbon footprint and contribute to a sustainable future.</p>
                </div>
            </div>
        </div>
    </div>
`;

const renderCalculator = () => {
    return `
        <div class="dashboard-container">
            <!-- Sidebar Navigation -->
            <aside class="dashboard-sidebar">
                <div class="sidebar-header">
                    <h2 style="font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem;">Categories</h2>
                    <p style="font-size: 0.75rem; color: var(--text-secondary);">Filter appliances</p>
                </div>
                <nav class="category-nav">
                    ${state.categories.map(cat => `
                        <button class="category-item ${state.activeCategoryId === cat.id ? 'active' : ''}" 
                                onclick="setActiveCategory('${cat.id}')">
                            <span class="category-icon">${cat.icon}</span>
                            <span class="category-label">${cat.name}</span>
                        </button>
                    `).join('')}
                </nav>
            </aside>

            <!-- Main Appliances Panel -->
            <main class="dashboard-main">
                <div class="main-header">
                    <div>
                        <h1 class="heading-lg" style="margin-bottom: 0.25rem;">
                            ${state.categories.find(c => c.id === state.activeCategoryId).name}
                        </h1>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Select items to add to your daily load.</p>
                    </div>
                    <div class="category-total-badge">
                        Category: <span>${getCategoryUsage(state.activeCategoryId).toFixed(2)} kWh</span>
                    </div>
                </div>

                <div class="appliance-grid-v2">
                    ${renderApplianceList()}
                </div>
            </main>

            <!-- Right Summary Sidebar -->
            <aside class="dashboard-summary">
                ${renderSummaryPanel()}
            </aside>
        </div>

        <div class="mobile-sticky-bar">
            ${renderMobileSummary()}
        </div>
    `;
};

const renderApplianceList = () => {
    const activeCat = state.categories.find(c => c.id === state.activeCategoryId);
    if (!activeCat.appliances.length) return `<div class="empty-state">No appliances in this category.</div>`;

    return activeCat.appliances.map(app => {
        const isExpanded = state.expandedAppliance === app.id;
        const totalAppWatts = app.options.reduce((sum, o) => sum + (o.watts * o.count), 0);
        const hasSelection = totalAppWatts > 0;
        
        return `
            <div class="appliance-card-v2 ${hasSelection ? 'selected' : ''}" id="app-${app.id}">
                <div class="app-card-top" onclick="toggleExpand('${app.id}')">
                    <div class="app-icon-box">
                        <i data-feather="${activeCat.feather}"></i>
                    </div>
                    <div class="app-info">
                        <h3 class="app-name">${app.name}</h3>
                        <p class="app-desc">${app.description}</p>
                    </div>
                    <div class="app-status">
                        ${hasSelection ? '<span class="active-dot"></span>' : ''}
                        <i data-feather="${isExpanded ? 'chevron-up' : 'chevron-down'}" style="width: 16px;"></i>
                    </div>
                </div>

                <div class="app-card-details ${isExpanded ? 'active' : ''}">
                    <div class="option-toggle-group">
                        ${app.options.map((opt, idx) => `
                            <button class="mode-toggle ${opt.count > 0 ? 'active' : ''} ${opt.efficient ? 'efficient' : ''}" 
                                    onclick="setOptionMode('${state.activeCategoryId}', '${app.id}', ${idx})">
                                ${opt.name} (${opt.watts}W)
                            </button>
                        `).join('')}
                    </div>

                    ${renderAppControls(app)}
                </div>
            </div>
        `;
    }).join('');
};

const renderAppControls = (app) => {
    const selectedOpt = app.options.find(o => o.count > 0);
    if (!selectedOpt) return `<p class="help-text">Tip: Select a mode to enable controls.</p>`;

    const optIdx = app.options.indexOf(selectedOpt);
    const dailyKwh = (selectedOpt.watts * selectedOpt.count * selectedOpt.hours / 1000).toFixed(2);

    return `
        <div class="controls-wrapper">
            <div class="control-group">
                <label>Quantity</label>
                <div class="counter small">
                    <button class="counter-btn-small" onclick="updateOpt('${state.activeCategoryId}', '${app.id}', ${optIdx}, 'count', -1)">-</button>
                    <span>${selectedOpt.count}</span>
                    <button class="counter-btn-small" onclick="updateOpt('${state.activeCategoryId}', '${app.id}', ${optIdx}, 'count', 1)">+</button>
                </div>
            </div>

            <div class="control-group">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <label>Hours per Day</label>
                    <span class="value-badge">${selectedOpt.hours}h</span>
                </div>
                <input type="range" class="slider-orange" min="0" max="24" step="0.5" value="${selectedOpt.hours}"
                       oninput="updateOpt('${state.activeCategoryId}', '${app.id}', ${optIdx}, 'hours', this.value)">
            </div>

            <div class="app-calc-footer">
                <div class="daily-calc">Daily Usage: <span>${dailyKwh} kWh</span></div>
                ${selectedOpt.efficient ? '<div class="save-badge">Energy Efficient ⚡</div>' : ''}
            </div>
        </div>
    `;
};

const renderSummaryPanel = () => {
    const totalKwh = calculateDailyUsage();
    const totalWatts = calculateTotalWatts();
    const monthlyUnits = (totalKwh * 30).toFixed(0);
    const recommendedKw = (totalKwh / 4 * 1.25).toFixed(1);

    return `
        <div class="summary-card-v2">
            <h2 class="summary-title">Live Summary</h2>
            
            <div class="stat-group">
                <div class="stat-item">
                    <span class="stat-label">Daily Load</span>
                    <span class="stat-value text-orange">${totalKwh.toFixed(2)} <small>kWh</small></span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Running Watts</span>
                    <span class="stat-value">${totalWatts.toLocaleString()} <small>W</small></span>
                </div>
            </div>

            <div class="units-box">
                <div style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 0.25rem;">Est. Monthly Units</div>
                <div style="font-size: 1.5rem; font-weight: 800; color: var(--text-primary);">${monthlyUnits} Units</div>
            </div>

            <div class="recommendation-box">
                <div class="box-header">
                    <i data-feather="sun" style="width: 16px; color: #f59e0b;"></i>
                    <span>Recommended System</span>
                </div>
                <div class="kw-value">${recommendedKw} kW</div>
                <p style="font-size: 0.7rem; color: #6b7280; line-height: 1.4; margin-top: 0.5rem;">
                    Based on 4 peak sun hours with 25% overhead buffer.
                </p>
            </div>

            <div class="progress-section">
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 0.5rem;">
                    <span>Load Distribution</span>
                    <span>100%</span>
                </div>
                <div class="progress-bar-v2">
                    <div class="progress-fill" style="width: ${Math.min(100, (totalKwh/20)*100)}%;"></div>
                </div>
            </div>

            <button class="btn btn-primary" style="width: 100%; padding: 1rem; margin-top: 2rem;" 
                    onclick="navigateTo('packages')">
                Get Detailed Proposal &rarr;
            </button>
        </div>
    `;
};

const renderMobileSummary = () => {
    const totalKwh = calculateDailyUsage();
    return `
        <div class="mobile-summary-inner">
            <div>
                <span style="font-size: 0.75rem; color: #fff;">Total Load:</span>
                <span style="font-size: 1.125rem; font-weight: 700; color: #fff; margin-left: 0.5rem;">${totalKwh.toFixed(2)} kWh</span>
            </div>
            <button class="btn btn-white btn-sm" onclick="navigateTo('packages')">Next</button>
        </div>
    `;
};

// Logic Helpers
const getMaterials = (panelCount) => [
    { name: 'Breakers (AC/DC)', qty: Math.ceil(panelCount / 8) + ' sets', icon: 'shield' },
    { name: 'DC Wiring (6mm)', qty: Math.ceil(panelCount * 14) + 'm', icon: 'zap' },
    { name: 'AC Wiring (core)', qty: '30m', icon: 'zap' },
    { name: 'Distribution Box', qty: '1 unit', icon: 'grid' },
    { name: 'Mounting Structure', qty: Math.ceil(panelCount / 2) + ' stands', icon: 'box' },
    { name: 'Earthing Kit', qty: '1 set', icon: 'anchor' }
];

const calculateSystemPrice = (tier = state.selectedPackage || 'standard') => {
    const basePrices = { basic: 150000, standard: 250000, premium: 450000 };
    const panelTotal = state.panels * CONFIG.panelPrice;
    
    // find closest inverter size or exact
    const availableSizes = Object.keys(CONFIG.inverterPrices[state.inverterType]).map(Number);
    const selectedSize = availableSizes.find(s => s >= state.inverterSize) || availableSizes[availableSizes.length - 1];
    const invTotal = CONFIG.inverterPrices[state.inverterType][selectedSize];
    
    const materialTotal = CONFIG.materialBasePrice + (state.panels * 5000); // scaled materials
    
    return basePrices[tier] + panelTotal + invTotal + materialTotal;
};

const renderPackages = () => {
    // Ensure we are in proposal mode when entering via packages
    state.installerViewMode = 'proposal';
    const totalKwh = calculateDailyUsage();
    const hasData = totalKwh > 0 || state.categories.some(cat => 
        cat.appliances.some(app => 
            app.options.some(opt => opt.count > 0 && opt.hours > 0)
        )
    );

    if (!hasData) {
        return `
            <div class="empty-state-card">
                <div class="empty-state-icon">
                    <i data-feather="database" style="width: 40px; height: 40px;"></i>
                </div>
                <h2 class="heading-md mb-4">No Load Data Found</h2>
                <p class="text-secondary mb-8">Please add your appliances in the load calculator to see your detailed load summary.</p>
                <button class="btn btn-primary" onclick="navigateTo('calculator')">Go to Calculator</button>
            </div>
        `;
    }

    const totalWatts = calculateTotalWatts();
    const systemSizeKW = (state.panels * CONFIG.panelWattage / 1000).toFixed(1);

    return `
        <div style="width: 100%; max-width: 1200px; padding-bottom: 5rem;">
            <!-- Load Summary Section (Existing) -->
            <!-- Load Analysis Summary (Previously missing) -->
            <div class="load-summary-section">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <h2 class="heading-lg" style="margin-bottom: 0.5rem;">Load Analysis Summary</h2>
                        <p class="text-secondary">Comprehensive breakdown of your energy consumption.</p>
                    </div>
                    <div style="text-align: right;">
                        <span class="text-secondary" style="font-size: 0.8125rem;">Est. Generation Required</span>
                        <div class="text-orange" style="font-size: 1.5rem; font-weight: 850;">${(totalKwh / 4 * 1.25).toFixed(1)} kW</div>
                    </div>
                </div>

                <div class="stat-card-grid">
                    <div class="stat-mini-card">
                        <span class="label">Daily Consumption</span>
                        <div class="value">${totalKwh.toFixed(2)}<span class="unit">kWh</span></div>
                    </div>
                    <div class="stat-mini-card">
                        <span class="label">Monthly Units</span>
                        <div class="value">${(totalKwh * 30).toFixed(0)}<span class="unit">Units</span></div>
                    </div>
                    <div class="stat-mini-card">
                        <span class="label">Peak Running Load</span>
                        <div class="value">${totalWatts.toLocaleString()}<span class="unit">W</span></div>
                    </div>
                </div>

                <div class="chart-grid">
                    <div class="chart-item">
                        <h3><i data-feather="pie-chart" style="width: 14px;"></i> Load Distribution (%)</h3>
                        <div style="flex: 1; position: relative; min-height: 0;">
                            <canvas id="donutChart"></canvas>
                        </div>
                    </div>
                    <div class="chart-item">
                        <h3><i data-feather="bar-chart-2" style="width: 14px;"></i> Daily Usage (kWh)</h3>
                        <div style="flex: 1; position: relative; min-height: 0;">
                            <canvas id="barChart"></canvas>
                        </div>
                    </div>
                </div>
            </div>

            <!-- System Configuration Section -->
            <div class="load-summary-section" style="margin-top: 3rem;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <h2 class="heading-lg" style="margin-bottom: 0.5rem;">System Configuration</h2>
                        <p class="text-secondary">Step 1: Choose Inverter Type & Step 2: Select Tier</p>
                    </div>
                    <div class="inverter-type-toggle">
                        <button class="toggle-btn ${state.inverterType === 'on-grid' ? 'active' : ''}" 
                                onclick="updateInverterType('on-grid')">On-Grid Inverter</button>
                        <button class="toggle-btn ${state.inverterType === 'hybrid' ? 'active' : ''}" 
                                onclick="updateInverterType('hybrid')">Hybrid Inverter</button>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
                    ${['basic', 'standard', 'premium'].map(tier => {
                        const data = PACKAGE_DATA[tier];
                        const price = calculateSystemPrice(tier);
                        const isActive = state.selectedPackage === tier;
                        return `
                            <div class="package-card ${isActive ? 'active' : ''}" onclick="selectPackageTier('${tier}')">
                                <div class="card-badge">${tier.toUpperCase()}</div>
                                <h3 class="heading-md" style="margin-bottom: 0.5rem;">${data.name}</h3>
                                <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 1.5rem;">${data.desc}</p>
                                
                                <div class="price-box">
                                    <span class="currency">Rs</span>
                                    <span class="value">${price.toLocaleString()}</span>
                                </div>

                                <div class="spec-grid">
                                    <div class="spec-item">
                                        <i data-feather="sun"></i>
                                        <span>${state.panels} Panels</span>
                                    </div>
                                    <div class="spec-item">
                                        <i data-feather="zap"></i>
                                        <span>${systemSizeKW} kW Size</span>
                                    </div>
                                    <div class="spec-item">
                                         <i data-feather="battery"></i>
                                         <span style="font-size: 0.7rem;">${data.battery}</span>
                                    </div>
                                    <div class="spec-item">
                                        <i data-feather="shield"></i>
                                        <span>${data.warranty}</span>
                                    </div>
                                </div>

                                <ul class="feature-list">
                                    ${data.features.map(f => `<li><i data-feather="check"></i> ${f}</li>`).join('')}
                                </ul>

                                <button class="btn ${isActive ? 'btn-primary' : 'btn-secondary'}" style="width: 100%; margin-top: 1rem;">
                                    ${isActive ? 'Selected' : 'Select Package'}
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            ${state.selectedPackage ? `
                <div class="customization-section mt-12 animate-in">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <!-- Panel Customizer -->
                        <div class="card">
                            <h3 class="heading-md mb-4">Fine-Tune System Size</h3>
                            <p class="text-secondary mb-6">Estimated load requires ~${(totalWatts/1000).toFixed(1)}kW. Current size: ${systemSizeKW}kW</p>
                            
                            <div class="control-group">
                                <label>Number of Panels (550W Tier 1)</label>
                                <div class="counter-large">
                                    <button onclick="updatePanelCount(-1)">-</button>
                                    <span>${state.panels}</span>
                                    <button onclick="updatePanelCount(1)">+</button>
                                </div>
                            </div>
                            
                            <div class="control-group mt-8">
                                <label>Select Inverter Capacity (kW)</label>
                                <div class="inverter-grid">
                                    ${[3, 5, 10, 15].map(kw => {
                                        const isSuitable = systemSizeKW <= kw && systemSizeKW >= (kw * 0.5);
                                        const isSelected = state.inverterSize === kw;
                                        return `
                                            <button class="inv-opt ${isSelected ? 'active' : ''} ${!isSuitable ? 'unsuitable' : ''}"
                                                    onclick="updateInverterSize(${kw})">
                                                ${kw}kW
                                            </button>
                                        `;
                                    }).join('')}
                                </div>
                                ${systemSizeKW > state.inverterSize ? `
                                    <p class="error-msg mt-2"><i data-feather="alert-triangle"></i> Selected inverter does not match your system size</p>
                                ` : ''}
                            </div>
                        </div>

                        <!-- Materials List -->
                        <div class="card">
                            <h3 class="heading-md mb-4">Installation Materials Included</h3>
                            <p class="text-secondary mb-6">Auto-scaled for a ${systemSizeKW}kW system.</p>
                            <div class="materials-list">
                                ${getMaterials(state.panels).map(m => `
                                    <div class="material-item">
                                        <div class="m-icon"><i data-feather="${m.icon}"></i></div>
                                        <span class="m-name">${m.name}</span>
                                        <span class="m-qty">${m.qty}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="final-summary-bar">
                        <div style="display: flex; align-items: center; gap: 2rem;">
                            <div>
                                <span style="font-size: 0.75rem; color: var(--text-secondary);">Estimated Total Price</span>
                                <div style="font-size: 2rem; font-weight: 850; color: var(--primary-orange);">Rs ${calculateSystemPrice().toLocaleString()}</div>
                            </div>
                            <div class="package-summary-tag">
                                ${PACKAGE_DATA[state.selectedPackage].name} Tier • ${state.inverterType.toUpperCase()}
                            </div>
                        </div>
                        <button class="btn btn-primary" style="padding: 1rem 3rem;" onclick="navigateTo('installers')">Continue to Selection &rarr;</button>
                    </div>
                </div>
            ` : ''}
            
            <div style="text-align: center; margin-top: 3rem;">
                <button class="btn btn-text" onclick="navigateTo('calculator')">Back to Calculator</button>
            </div>
        </div>
    `;
};

const renderLoadCharts = () => {
    const totalKwh = calculateDailyUsage();
    if (totalKwh <= 0) return;

    const summaryData = state.categories.map(cat => ({
        label: cat.name,
        kwh: getCategoryUsage(cat.id)
    })).filter(d => d.kwh > 0);

    if (summaryData.length === 0) return;

    const labels = summaryData.map(d => d.label);
    const values = summaryData.map(d => d.kwh);
    const colors = [
        '#F97316', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'
    ];

    // Donut Chart
    const donutCtx = document.getElementById('donutChart')?.getContext('2d');
    if (donutCtx) {
        new Chart(donutCtx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: colors,
                    hoverOffset: 15,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { padding: 20, usePointStyle: true, font: { family: 'Inter', size: 11 } }
                    }
                },
                cutout: '72%'
            }
        });
    }

    // Bar Chart
    const barCtx = document.getElementById('barChart')?.getContext('2d');
    if (barCtx) {
        new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Daily kWh',
                    data: values,
                    backgroundColor: colors.map(c => c + '22'),
                    borderColor: colors,
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { borderDash: [5, 5], color: '#e2e8f0' },
                        ticks: { font: { family: 'Inter' } }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter' } }
                    }
                }
            }
        });
    }
};

const renderCustomize = () => {
    let basePrice = state.selectedPackage === 'basic' ? 500000 : state.selectedPackage === 'premium' ? 750000 : 1200000;
    let extraPanelCost = (state.panels - 10) * 15000; // Rs 15000 per panel over 10
    let total = basePrice + extraPanelCost;

    return `
        <div style="max-width: 900px; width: 100%;">
            <div class="text-center mb-8">
                <h1 class="heading-lg">Customize Your System</h1>
                <p class="subtitle">Upgrade your components for better performance and savings.</p>
            </div>
            
            <div class="grid" style="grid-template-columns: 2fr 1fr; gap: 2rem;">
                <!-- Options -->
                <div>
                    <div class="card mb-8">
                        <h3 class="heading-md" style="font-size: 1.125rem;">Number of Panels</h3>
                        <p class="text-secondary" style="font-size: 0.875rem; margin-bottom: 1rem;">Adjust to increase generation capacity (Rs15,000/panel)</p>
                        
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <input type="range" id="panelSlider" min="5" max="30" value="${state.panels}" style="flex: 1; accent-color: var(--primary-orange);">
                            <span style="font-weight: 700; font-size: 1.25rem;">${state.panels}</span>
                        </div>
                    </div>
                </div>

                <!-- Summary -->
                <div>
                    <div class="card" style="position: sticky; top: 2rem;">
                        <h3 class="heading-md" style="font-size: 1.125rem;">Price Summary</h3>
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; margin-bottom: 0.5rem; font-size: 0.875rem;">
                            <span class="text-secondary">Base Package</span>
                            <span>Rs ${basePrice.toLocaleString()}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem; margin-bottom: 1rem; font-size: 0.875rem;">
                            <span class="text-secondary">Extra Panels Options</span>
                            <span>Rs ${extraPanelCost.toLocaleString()}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 2rem;">
                            <span style="font-weight: 600;">Total Price</span>
                            <span class="text-orange" style="font-weight: 700; font-size: 1.25rem;">Rs ${total.toLocaleString()}</span>
                        </div>

                        <button class="btn btn-primary" style="width: 100%;" onclick="navigateTo('user-info')">Continue to Installer</button>
                    </div>
                </div>
            </div>
            <div style="margin-top: 2rem;">
                <button class="btn btn-text" onclick="navigateTo('packages')">Back to Packages</button>
            </div>
        </div>
    `;
};

const renderInstallerEntrance = () => {
    // Reset selection if entering anew
    state.selectedInstaller = null;
    
    return `
        <div style="max-width: 900px; width: 100%; padding-bottom: 5rem;" class="animate-in">
            <div class="text-center mb-12">
                <h1 class="heading-lg">Solar Installer Access</h1>
                <p class="subtitle">Select the path that best fits your current solar journey.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <!-- Option 1: New User -->
                <div class="selection-card" onclick="navigateTo('calculator')">
                    <div class="s-icon"><i data-feather="monitor"></i></div>
                    <div class="s-badge">Recommended</div>
                    <h3 class="heading-md">Calculate Your Load First</h3>
                    <p class="text-secondary">Best for new users who want a complete solar solution tailored to their monthly units.</p>
                    <button class="btn btn-primary mt-6">Start Calculator &rarr;</button>
                </div>
                
                <!-- Option 2: Direct Access -->
                <div class="selection-card" onclick="startInstallerDirectFlow()">
                    <div class="s-icon"><i data-feather="users"></i></div>
                    <h3 class="heading-md">View Installers Directly</h3>
                    <p class="text-secondary">For users who already have a system or just want to contact providers directly.</p>
                    <button class="btn btn-secondary mt-6" style="border: 1px solid var(--border-color);">Explore List &rarr;</button>
                </div>
            </div>
        </div>
    `;
};

const renderInstallers = () => {
    const installers = [
        'Nizam Energy',
        'Pak Solar Energy',
        'Pantera Energy',
        'Beyond Green Solar',
        'Welldone Amir',
        'Electsun Engineering'
    ];

    const isDirect = state.installerViewMode === 'direct';

    return `
        <div style="max-width: 1000px; width: 100%; padding-bottom: 5rem;">
            <div class="text-center mb-8">
                <h1 class="heading-lg">${isDirect ? 'Certified Solar Installers' : 'Select an Installer'}</h1>
                <p class="subtitle">${isDirect ? 'Contact top providers in Pakistan for your solar needs.' : 'Choose a certified provider to handle your solar installation.'}</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${installers.map(name => {
                    const isSelected = state.selectedInstaller === name;
                    return `
                        <div class="installer-card ${isSelected ? 'active' : ''}" onclick="selectInstaller('${name}')">
                            <div class="installer-badge">Certified Installer</div>
                            <div class="installer-icon">
                                <i data-feather="briefcase"></i>
                            </div>
                            <h3 class="heading-md" style="font-size: 1.125rem; margin-bottom: 0.5rem;">${name}</h3>
                            <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 1.5rem;">Expert Solar Provider specializing in residential and industrial systems.</p>
                            
                            <button class="btn ${isSelected ? 'btn-primary' : 'btn-secondary'}" style="width: 100%;">
                                ${isSelected ? '<i data-feather="check"></i> Selected' : (isDirect ? 'Select for Contact' : 'Select Installer')}
                            </button>
                        </div>
                    `;
                }).join('')}
            </div>

            <div class="final-summary-bar mt-12 animate-in" style="${!state.selectedInstaller ? 'display: none;' : ''}">
                <div style="display: flex; align-items: center; gap: 2rem;">
                    <div>
                        <span style="font-size: 0.75rem; color: var(--text-secondary);">Selected Provider</span>
                        <div style="font-size: 1.5rem; font-weight: 800; color: var(--primary-orange);">${state.selectedInstaller}</div>
                    </div>
                </div>
                <button class="btn btn-primary" style="padding: 1rem 3rem;" onclick="navigateTo('user-info')">Continue to Contact &rarr;</button>
            </div>

            <div style="text-align: center; margin-top: 3rem;">
                <button class="btn btn-text" onclick="navigateTo('${isDirect ? 'installer-entrance' : 'packages'}')">
                    Back to ${isDirect ? 'Selection' : 'Packages'}
                </button>
            </div>
        </div>
    `;
};

const renderUserInfo = () => {
    const hasProposal = state.selectedPackage !== null;

    return `
        <div style="max-width: 1000px; width: 100%; border-radius: 24px; overflow: hidden; display: flex; flex-direction: column; gap: 2rem;">
            <div class="text-center mb-4">
                <h1 class="heading-lg">Finalize Your Inquiry</h1>
                <p class="subtitle">Enter your details for ${state.selectedInstaller} to process your request.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <!-- Contact Form -->
                <div class="card p-8">
                    <h3 class="heading-md mb-6" style="font-size: 1.25rem;"><i data-feather="user"></i> Contact Details</h3>
                    <div class="input-group">
                        <label>Full Name</label>
                        <div style="position: relative; display: flex; align-items: center;">
                            <i data-feather="user" style="position: absolute; left: 1rem; color: var(--text-secondary); width: 18px;"></i>
                            <input type="text" class="input-control" style="width: 100%; padding-left: 2.5rem;" placeholder="John Doe" id="nameInput" value="${state.userInfo.name}">
                        </div>
                    </div>
                    <div class="input-group">
                        <label>City</label>
                        <div style="position: relative; display: flex; align-items: center;">
                            <i data-feather="map-pin" style="position: absolute; left: 1rem; color: var(--text-secondary); width: 18px;"></i>
                            <input type="text" class="input-control" style="width: 100%; padding-left: 2.5rem;" placeholder="Karachi" id="cityInput" value="${state.userInfo.city}">
                        </div>
                    </div>
                    <div class="input-group" style="margin-bottom: 2rem;">
                        <label>Phone Number</label>
                        <div style="position: relative; display: flex; align-items: center;">
                            <i data-feather="phone" style="position: absolute; left: 1rem; color: var(--text-secondary); width: 18px;"></i>
                            <input type="tel" class="input-control" style="width: 100%; padding-left: 2.5rem;" placeholder="+92 300 1234567" id="phoneInput" value="${state.userInfo.phone}">
                        </div>
                    </div>
                    <button class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem;" onclick="submitForm()">Submit Inquiry to ${state.selectedInstaller} &rarr;</button>
                </div>

                <!-- Inquiry Summary Context -->
                <div class="card p-8" style="background: var(--bg-light); border-style: dashed;">
                    <h3 class="heading-md mb-6" style="font-size: 1.25rem;"><i data-feather="info"></i> Inquiry Context</h3>
                    
                    ${hasProposal ? `
                        <div class="package-summary-context">
                            <div class="label" style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 0.25rem;">Selected Solution</div>
                            <div class="value" style="font-size: 1.25rem; font-weight: 700; color: var(--primary-orange); margin-bottom: 1rem;">${PACKAGE_DATA[state.selectedPackage].name} Package</div>
                            
                            <div class="divider" style="height: 1px; background: var(--border-color); margin: 1rem 0;"></div>
                            
                            <ul style="list-style: none; margin: 0; padding: 0;">
                                <li style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.875rem;">
                                    <span class="text-secondary">System Size:</span>
                                    <span style="font-weight: 600;">${(state.panels * CONFIG.panelWattage / 1000).toFixed(1)} kW</span>
                                </li>
                                <li style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.875rem;">
                                    <span class="text-secondary">Inverter:</span>
                                    <span style="font-weight: 600;">${state.inverterSize}kW ${state.inverterType}</span>
                                </li>
                                <li style="display: flex; justify-content: space-between; margin-top: 1rem; font-size: 1rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                                    <span style="font-weight: 700;">Est. Price:</span>
                                    <span style="font-weight: 800; color: var(--text-primary);">Rs ${calculateSystemPrice().toLocaleString()}</span>
                                </li>
                            </ul>
                        </div>
                    ` : `
                        <div class="direct-contact-context text-center" style="padding: 2rem 1rem;">
                            <div style="background: #fff; width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; border: 1px solid var(--border-color);">
                                <i data-feather="message-square" style="color: var(--primary-orange);"></i>
                            </div>
                            <h4 style="font-weight: 700; margin-bottom: 0.5rem;">Direct Contact Inquiry</h4>
                            <p class="text-secondary" style="font-size: 0.875rem; line-height: 1.6;">
                                You are contacting the installer directly. Load and system sizing details have not been provided for this request.
                            </p>
                            <div style="margin-top: 1.5rem; font-size: 0.75rem; color: var(--primary-orange); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
                                Certified Provider: ${state.selectedInstaller}
                            </div>
                        </div>
                    `}
                </div>
            </div>

            <div style="text-align: center;">
                <button class="btn btn-text" onclick="navigateTo('installers')">Back to Selection</button>
            </div>
        </div>
    `;
};

const renderLogin = () => `
    <div style="max-width: 450px; width: 100%;">
        <div class="text-center mb-8">
            <h1 class="heading-lg">Welcome Back</h1>
            <p class="subtitle">Log in to access your saved solar projects.</p>
        </div>
        <div class="card">
            <form id="loginForm">
                <div class="input-group">
                    <label>Email Address</label>
                    <input type="email" class="input-control" placeholder="name@example.com" id="loginEmail" required>
                </div>
                <div class="input-group" style="margin-bottom: 0.5rem;">
                    <label>Password</label>
                    <input type="password" class="input-control" placeholder="••••••••" id="loginPass" required>
                </div>
                <div style="text-align: right; margin-bottom: 1.5rem;">
                    <a href="#" class="text-orange" style="font-size: 0.8125rem; text-decoration: none;">Forgot password?</a>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.75rem;">Log In</button>
            </form>
            <div style="text-align: center; margin-top: 1.5rem; font-size: 0.875rem; color: var(--text-secondary);">
                Don't have an account? <a href="#" onclick="navigateTo('signup')" class="text-orange" style="text-decoration: none; font-weight: 500;">Sign up</a>
            </div>
        </div>
    </div>
`;

const renderSignup = () => `
    <div style="max-width: 450px; width: 100%;">
        <div class="text-center mb-8">
            <h1 class="heading-lg">Create Account</h1>
            <p class="subtitle">Start your journey to clean energy today.</p>
        </div>
        <div class="card">
            <form id="signupForm">
                <div class="input-group">
                    <label>Full Name</label>
                    <input type="text" class="input-control" placeholder="John Doe" id="signupName" required>
                </div>
                <div class="input-group">
                    <label>Email Address</label>
                    <input type="email" class="input-control" placeholder="name@example.com" id="signupEmail" required>
                </div>
                <div class="input-group">
                    <label>Password</label>
                    <input type="password" class="input-control" placeholder="Create a password" id="signupPass" required>
                </div>
                <div class="input-group" style="margin-bottom: 2rem;">
                    <label>Confirm Password</label>
                    <input type="password" class="input-control" placeholder="Repeat password" id="signupPassConf" required>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.75rem;">Create Account</button>
            </form>
            <div style="text-align: center; margin-top: 1.5rem; font-size: 0.875rem; color: var(--text-secondary);">
                Already have an account? <a href="#" onclick="navigateTo('login')" class="text-orange" style="text-decoration: none; font-weight: 500;">Log in</a>
            </div>
        </div>
    </div>
`;

const renderNavbar = () => {
    const navActions = document.querySelector('.nav-actions');
    if (!navActions) return;

    if (state.isLoggedIn) {
        navActions.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="display: flex; align-items: center; gap: 0.5rem; background: rgba(249, 115, 22, 0.1); padding: 0.5rem 1rem; border-radius: 999px;">
                    <div style="width: 24px; height: 24px; background: var(--primary-orange); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white;">
                        <i data-feather="user" style="width: 14px; height: 14px;"></i>
                    </div>
                    <span style="font-weight: 500; font-size: 0.875rem;">${state.user.name.split(' ')[0]}</span>
                </div>
                <button class="btn btn-text" onclick="handleLogout()" style="font-size: 0.8125rem;">Log Out</button>
            </div>
        `;
    } else {
        navActions.innerHTML = `
            <button class="btn btn-text" id="navLoginBtn">Log In</button>
            <button class="btn btn-primary" id="navSignupBtn">Get Started</button>
        `;
        document.getElementById('navLoginBtn').onclick = () => navigateTo('login');
        document.getElementById('navSignupBtn').onclick = () => navigateTo('signup');
    }
    feather.replace();

    // Update nav links active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.nav === state.view || (state.view === 'home' && link.dataset.nav === 'home')) {
            link.classList.add('active');
        }
    });
};

/* --- Event Attachers --- */

const attachCalculatorEvents = () => {
    // Logic handled by onclick/onchange in template for faster reflow
};

window.toggleExpand = (appId) => {
    state.expandedAppliance = state.expandedAppliance === appId ? null : appId;
    render();
};

window.setActiveCategory = (catId) => {
    state.activeCategoryId = catId;
    render();
};

// --- Added for Advanced Packages ---
window.updateInverterType = (type) => {
    state.inverterType = type;
    render();
};

window.selectPackageTier = (tier) => {
    state.selectedPackage = tier;
    render();
};

window.updatePanelCount = (val) => {
    state.panels = Math.max(1, state.panels + val);
    render();
};

window.selectInstaller = (installerName) => {
    state.selectedInstaller = installerName;
    render();
};

window.startInstallerDirectFlow = () => {
    state.installerViewMode = 'direct';
    navigateTo('installers');
};

window.contactInstaller = (name) => {
    alert(`${name} has been notified. An installer will contact you soon to discuss your requirements.`);
};


window.updateInverterSize = (kw) => {
    state.inverterSize = kw;
    render();
};
// ------------------------------------

window.setOptionMode = (catId, appId, optIdx) => {
    const cat = state.categories.find(c => c.id === catId);
    const app = cat.appliances.find(a => a.id === appId);
    
    // Clear other options in this appliance to ensure one mode at a time
    app.options.forEach((opt, idx) => {
        if (idx === optIdx) {
            opt.count = 1; // Default to 1 on selection
            if (opt.hours === 0) opt.hours = 4; // Default sensible hours
        } else {
            opt.count = 0;
        }
    });
    render();
};

window.updateOpt = (catId, appId, optIdx, field, val) => {
    const cat = state.categories.find(c => c.id === catId);
    const app = cat.appliances.find(a => a.id === appId);
    const opt = app.options[optIdx];
    
    if (field === 'count') {
        opt.count = Math.max(0, opt.count + val);
    } else if (field === 'hours') {
        opt.hours = parseFloat(val) || 0;
    }
    render();
};

const attachPackageEvents = () => {};

const attachCustomizeEvents = () => {
    const slider = document.getElementById('panelSlider');
    if(slider) {
        slider.addEventListener('input', (e) => {
            state.panels = parseInt(e.target.value);
            render();
        });
    }
};

const attachUserEvents = () => {
    ['name', 'city', 'phone'].forEach(field => {
        const input = document.getElementById(field + 'Input');
        if (input) {
            input.addEventListener('change', (e) => {
                state.userInfo[field] = e.target.value;
            });
        }
    });
};

const attachLoginEvents = () => {
    const form = document.getElementById('loginForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPass').value;
        
        const account = state.accounts.find(a => a.email === email && a.pass === pass);
        if (account) {
            handleLoginSuccess(account);
        } else {
            alert("Invalid email or password. Please try again.");
        }
    });
};

const attachSignupEvents = () => {
    const form = document.getElementById('signupForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const pass = document.getElementById('signupPass').value;
        const passConf = document.getElementById('signupPassConf').value;

        if (pass !== passConf) {
            alert("Passwords do not match!");
            return;
        }

        if (state.accounts.find(a => a.email === email)) {
            alert("An account with this email already exists.");
            return;
        }

        const newAccount = { name, email, pass };
        state.accounts.push(newAccount);
        localStorage.setItem('solariq_accounts', JSON.stringify(state.accounts));
        
        handleLoginSuccess(newAccount);
        alert("Account created successfully!");
    });
};

const handleLoginSuccess = (user) => {
    state.isLoggedIn = true;
    state.user = user;
    localStorage.setItem('solariq_session', JSON.stringify(user));
    navigateTo('home');
};

window.handleLogout = () => {
    state.isLoggedIn = false;
    state.user = null;
    localStorage.removeItem('solariq_session');
    navigateTo('home');
};

// Actions
window.submitForm = () => {
    // Collect Name input since onchange might not fire if not blurred
    state.userInfo.name = document.getElementById('nameInput').value;
    state.userInfo.city = document.getElementById('cityInput').value;
    state.userInfo.phone = document.getElementById('phoneInput').value;

    if(!state.userInfo.name || !state.userInfo.phone) {
        alert("Please fill out your Name and Phone Number to get a quote.");
        return;
    }

    // Success transition
    navigateTo('report');
};

const renderReport = () => {
    const totalKwh = calculateDailyUsage();
    const recommendedKw = (totalKwh / 4 * 1.25).toFixed(1);
    const hasAudit = totalKwh > 0;
    const items = getMaterials(state.panels);
    const sysPrice = calculateSystemPrice();
    const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    return `
        <div class="report-container animate-in">
            <!-- Report Header -->
            <div class="report-header shadow-sm">
                <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 0.5rem; color: var(--primary-orange); font-weight: 850; font-size: 1.5rem; margin-bottom: 0.25rem;">
                            <i data-feather="sun" style="width: 28px; height: 28px;"></i>
                            SOLARIQ
                        </div>
                        <p style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.1em;">Professional Solar Audit Report</p>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-weight: 700; color: var(--text-primary);">Report #${Math.floor(Math.random()*90000) + 10000}</div>
                        <div style="font-size: 0.8125rem; color: var(--text-secondary);">${date}</div>
                    </div>
                </div>
            </div>

            <div class="report-body">
                <!-- Status Row -->
                <div class="report-status-bar mb-8">
                    <div class="status-badge"><i data-feather="check-circle" style="width: 14px;"></i> Inquiry Submitted Successfully</div>
                    <p class="text-secondary" style="font-size: 0.8125rem;">Your details have been shared with <strong>${state.selectedInstaller}</strong>.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <!-- Client & Installer Info -->
                    <div class="report-card">
                        <h3 class="report-card-title"><i data-feather="user"></i> Client Information</h3>
                        <div class="info-row"><span>Name:</span> <strong>${state.userInfo.name}</strong></div>
                        <div class="info-row"><span>City:</span> <strong>${state.userInfo.city}</strong></div>
                        <div class="info-row"><span>Phone:</span> <strong>${state.userInfo.phone}</strong></div>
                        
                        <div class="divider"></div>
                        
                        <h3 class="report-card-title"><i data-feather="briefcase"></i> Selected Installer</h3>
                        <div class="info-row"><span>Company:</span> <strong>${state.selectedInstaller}</strong></div>
                        <div class="info-row"><span>Status:</span> <span class="text-orange" style="font-weight: 700;">Certified Partner</span></div>
                    </div>

                    <!-- Energy Audit -->
                    <div class="report-card">
                        <h3 class="report-card-title"><i data-feather="zap"></i> Energy Audit Summary</h3>
                        ${hasAudit ? `
                            <div class="grid grid-cols-2 gap-4 mb-4">
                                <div class="stat-box">
                                    <label>Daily Load</label>
                                    <div class="val">${totalKwh.toFixed(2)} <span>kWh</span></div>
                                </div>
                                <div class="stat-box">
                                    <label>Monthly average</label>
                                    <div class="val">${(totalKwh * 30).toFixed(0)} <span>Units</span></div>
                                </div>
                            </div>
                            <p style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.5;">Based on your appliance selection, we recommend a <strong>${recommendedKw}kW</strong> system for optimal savings.</p>
                        ` : `
                            <div style="text-align: center; padding: 1.5rem 0;">
                                <i data-feather="alert-circle" style="color: #cbd5e1; margin-bottom: 0.5rem;"></i>
                                <p class="text-secondary" style="font-size: 0.875rem;">Load data was not provided for this inquiry.</p>
                            </div>
                        `}
                    </div>
                </div>

                <!-- System Configuration (Full Width if audit exists) -->
                ${state.selectedPackage ? `
                    <div class="report-card mt-8">
                        <h3 class="report-card-title"><i data-feather="settings"></i> Proposed System Configuration</h3>
                        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            <div class="config-item">
                                <label>Base Package</label>
                                <div>${PACKAGE_DATA[state.selectedPackage].name}</div>
                            </div>
                            <div class="config-item">
                                <label>Inverter size</label>
                                <div>${state.inverterSize}kW ${state.inverterType.toUpperCase()}</div>
                            </div>
                            <div class="config-item">
                                <label>Solar Panels</label>
                                <div>${state.panels} x 550W Tier-1</div>
                            </div>
                            <div class="config-item">
                                <label>Total Capacity</label>
                                <div class="text-orange" style="font-weight: 800;">${((state.panels * 550)/1000).toFixed(1)} kW</div>
                            </div>
                        </div>

                        <div class="divider"></div>

                        <h3 class="report-card-title" style="font-size: 0.875rem; color: var(--text-secondary);">Installation Material (BOM)</h3>
                        <div class="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-8">
                            ${items.map(i => `
                                <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; border-bottom: 1px solid #f1f5f9; padding-bottom: 0.25rem;">
                                    <span class="text-secondary">${i.name}</span>
                                    <span style="font-weight: 600;">${i.qty}</span>
                                </div>
                            `).join('')}
                        </div>
                        
                        <div style="margin-top: 2rem; background: var(--bg-light); padding: 1.5rem; border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: 700; color: var(--text-primary);">Estimated Project Total:</span>
                            <span class="text-orange" style="font-size: 1.5rem; font-weight: 850;">Rs ${sysPrice.toLocaleString()}</span>
                        </div>
                    </div>
                ` : ''}

                <div class="report-footer no-print">
                   <button class="btn btn-primary" onclick="window.print()" style="gap: 0.5rem;">
                        <i data-feather="download"></i> Download PDF Report
                   </button>
                   <button class="btn btn-text" onclick="navigateTo('home')" style="border: 1px solid var(--border-color);">
                        Return to Home
                   </button>
                </div>
            </div>
            
            <p class="no-print" style="text-align: center; font-size: 0.75rem; color: var(--text-secondary); margin-top: 2rem;">
                © 2026 SolarIQ Advanced Energy Audit System. All rights reserved.
            </p>
        </div>
    `;
};

// Boot
document.addEventListener('DOMContentLoaded', () => {
    feather.replace(); // Init nav icons
    
    // Top Nav binding
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(e.currentTarget.dataset.nav);
        });
    });
    
    document.getElementById('navGetStartedBtn')?.addEventListener('click', () => {
        navigateTo('calculator');
    });

    // Start App
    render();
});
