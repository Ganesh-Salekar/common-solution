// --- DATASET: 30 SYSTEMIC ENTERPRISE VULNERABILITIES ---
const vulnerabilities = [
    // --- CATEGORY 5: MACROECONOMICS, DEBT & INFLATION (1-15) ---
    {
        id: 1,
        category: 5,
        title: "Sustained High Refinancing Costs",
        victim: "Real Estate Investment Trusts / Brookfield",
        impact: "Maturity walls in 2026/2027 forcing refinancing at 3x historic yields, severely compressing equity returns.",
        difficulty: 1, // Tier 1: Extreme
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Stress-Test Capital Allocation", desc: "Audit and run sensitivity models on the maturity timeline under 6%, 7%, and 8% interest rate scenarios." },
                { num: "Phase 2", title: "Asset Divestment & Recycling", desc: "Shed low-yield non-core commercial assets to generate cash reserves and pay down high-yield liabilities." },
                { num: "Phase 3", title: "Debt Restructuring", desc: "Issue private placement debt or structure equity joint ventures to stretch maturity runways by 24-36 months." }
            ]
        }
    },
    {
        id: 2,
        category: 5,
        title: "Wage-Price Spiral Compression",
        victim: "QSR & Retail / Darden Restaurants",
        impact: "Labor cost inflation outstripping pricing power, eroding gross margins by 150-250 bps.",
        difficulty: 2, // Tier 2: High
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Automate Back-of-House", desc: "Deploy automatic kitchen management software and self-ordering kiosk terminals to trim hours." },
                { num: "Phase 2", title: "Value-Added Menu Engineering", desc: "Reprice premium goods and cluster low-cost high-margin bundles to mask overall inflation increases." },
                { num: "Phase 3", title: "Predictive Scheduling Shifts", desc: "Leverage localized foot-traffic AI tools to schedule shifts precisely matching historical peaks." }
            ]
        }
    },
    {
        id: 3,
        category: 5,
        title: "Maturity Wall Liquidity Squeeze",
        victim: "Highly Leveraged Telecom / Altice USA",
        impact: "Imminent debt maturities with restricted access to capital markets, triggering credit rating downgrades.",
        difficulty: 1,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Bond Exchange Offerings", desc: "Execute discount debt exchanges offering higher covenants in trade for deferred repayment timelines." },
                { num: "Phase 2", title: "Operating Expense Freeze", desc: "Execute immediate 12% headcount reduction across non-revenue generating admin and support positions." },
                { num: "Phase 3", title: "Alternative Private Capital", desc: "Partner with private credit funds to secure emergency liquidity lines, bypassing open public debt markets." }
            ]
        }
    },
    {
        id: 4,
        category: 5,
        title: "Supply Chain Deglobalization Costs",
        victim: "Advanced Electronics / Apple",
        impact: "Transitioning manufacturing footprints from low-cost regions to domestic hubs increasing unit costs by 18%.",
        difficulty: 2,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Nearshoring Feasibility", desc: "Establish modular manufacturing hubs in geographical proximity like Mexico or Eastern Europe." },
                { num: "Phase 2", title: "Dual-Vendor Sourcing", desc: "Abolish single-source suppliers and implement 60/40 volume distribution to protect production lines." },
                { num: "Phase 3", title: "Robotic Assembly Lines", desc: "Mitigate expensive domestic labor by automating component sorting and quality control checks." }
            ]
        }
    },
    {
        id: 5,
        category: 5,
        title: "FX Volatility Margin Erosion",
        victim: "Multinational Consumer Goods / Unilever",
        impact: "Unhedged exposure to weakening emerging market currencies reducing reported net revenue by 4-6%.",
        difficulty: 3, // Tier 3: Moderate
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Rolling FX Hedging", desc: "Implement rolling multi-layered forwards and option contracts covering 80% of forecasted EM transactions." },
                { num: "Phase 2", title: "Dynamic Local Pricing", desc: "Implement currency-indexed pricing strategies that adjust monthly based on exchange rate corridors." },
                { num: "Phase 3", title: "Regional Sourcing Realignment", desc: "Source raw materials locally in volatile currency markets to align expenses with revenues." }
            ]
        }
    },
    {
        id: 6,
        category: 5,
        title: "Energy Price Shock Vulnerability",
        victim: "Industrial Chemicals / BASF",
        impact: "Reliance on volatile natural gas prices causing unpredictable production shutdowns and margin spikes.",
        difficulty: 1,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Power Purchase Agreements (PPAs)", desc: "Lock in long-term fixed-rate solar/wind utility supply agreements to hedge fossil fuel volatility." },
                { num: "Phase 2", title: "Hybrid Energy Backups", desc: "Convert industrial boiler elements to allow flexible swapping between gas, oil, and electricity." },
                { num: "Phase 3", title: "Thermal Efficiency Retrofits", desc: "Deploy AI waste-heat recovery networks to recycle energy and reduce base consumption by 15%." }
            ]
        }
    },
    {
        id: 7,
        category: 5,
        title: "Commercial Real Estate Valuations Collapse",
        victim: "Regional Banking / New York Community Bancorp",
        impact: "Falling office valuations leading to loan-to-value covenant breaches and surge in non-performing assets.",
        difficulty: 2,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "LTV Covenant Recalibration", desc: "Pre-emptively negotiate loan modifications and restructuring terms before official default markers hit." },
                { num: "Phase 2", title: "Portfolio Diversification", desc: "Decrease commercial real estate weighting and scale up asset-backed logistics/industrial lending." },
                { num: "Phase 3", title: "Asset Conversion Structuring", desc: "Structure joint venture programs to convert obsolete office assets into premium mixed-use/residential units." }
            ]
        }
    },
    {
        id: 8,
        category: 5,
        title: "Consumer Value Retreat & Down-Trading",
        victim: "Premium Retail / Target",
        impact: "Mid-income shoppers shifting to discount retailers, leading to high inventory write-downs.",
        difficulty: 2,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Private Label Expansion", desc: "Launch and aggressively market in-house value brands to capture price-sensitive shoppers." },
                { num: "Phase 2", title: "Dynamic Promo Optimization", desc: "Implement hyper-targeted personalized deals on core essentials via loyalty app algorithms." },
                { num: "Phase 3", title: "Inventory SKU Consolidation", desc: "Discontinue low-turnover premium brands and focus retail shelf space on high-velocity value items." }
            ]
        }
    },
    {
        id: 9,
        category: 5,
        title: "Student Loan Repayment Drag",
        victim: "Fast-Casual Dining / Sweetgreen",
        impact: "Discretionary spend reduction among Gen Z & Millennials due to resumed student loan debt service.",
        difficulty: 3,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Lunch-Hour Value Bundling", desc: "Introduce budget-friendly combo sets to keep traffic active among young corporate professionals." },
                { num: "Phase 2", title: "Loyalty Tier Adjustments", desc: "Increase point multiplier thresholds during off-peak hours to incentivize repeated visits." },
                { num: "Phase 3", title: "Digital Coupon Integration", desc: "Distribute discount offers directly via target push notifications based on student/alumni segments." }
            ]
        }
    },
    {
        id: 10,
        category: 5,
        title: "Pension Fund Deficit Underfunding",
        victim: "Legacy Automotive / Ford Motor Company",
        impact: "High interest rates and volatile equity yields increasing unfunded pension liabilities, requiring cash injections.",
        difficulty: 3,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Liability-Driven Investment", desc: "Tilt pension asset portfolios from high-risk equities to long-duration bonds matching maturity payouts." },
                { num: "Phase 2", title: "Lump-Sum Buyout Offers", desc: "Provide current and former employees option packages to settle monthly obligations in single cash terms." },
                { num: "Phase 3", title: "Plan Freezing & Transition", desc: "Freeze defined benefit payouts for new hires and transition structural plans to modern defined contribution 401ks." }
            ]
        }
    },
    {
        id: 11,
        category: 5,
        title: "Squeezed Small-Business Creditors",
        victim: "B2B SaaS / Shopify",
        impact: "Small merchant bankruptcies rising, leading to high bad-debt reserves and slowing ARR growth.",
        difficulty: 2,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Credit Score Reinforcement", desc: "Revamp underwriting algorithms by integrating real-time cash balance data from banking portals." },
                { num: "Phase 2", title: "Staged Payment Structuring", desc: "Transition monthly invoices into weekly micro-payments to reduce systemic exposure risks." },
                { num: "Phase 3", title: "Merchant Assistance Suite", desc: "Offer credit education and discount toolkits to bolster merchant survival rates during recessions." }
            ]
        }
    },
    {
        id: 12,
        category: 5,
        title: "Inventory Carrying Cost Surges",
        victim: "Sports Apparel / Nike",
        impact: "Cost of capital driving inventory holding costs up by 25%, forcing heavy promotional discounting.",
        difficulty: 3,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Predictive Demand Sensing", desc: "Integrate regional weather, social media trends, and wholesale records into inventory routing engines." },
                { num: "Phase 2", title: "Micro-Fulfillment Logistics", desc: "Shift from centralized bulk warehouses to distributed regional nodes to expedite stock turn." },
                { num: "Phase 3", title: "Factory-to-Consumer Sourcing", desc: "Ship products directly from assembly factories to consumer doorsteps for premium online transactions." }
            ]
        }
    },
    {
        id: 13,
        category: 5,
        title: "Commodity Input Price Spikes",
        victim: "Food & Beverage / Hershey's",
        impact: "Historical high cocoa prices compressing confectionary operating profit margin by 300 bps.",
        difficulty: 2,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Commodity Derivative Hedging", desc: "Maintain structured options and future positions covering 18 months of raw ingredient needs." },
                { num: "Phase 2", title: "Alternate Sourcing Channels", desc: "Form long-term supply alliances with direct co-operatives in newer cultivation regions." },
                { num: "Phase 3", title: "Recipe & Pack Architecture", desc: "Slightly modify product configurations or bundle options to maintain standard pricing boundaries." }
            ]
        }
    },
    {
        id: 14,
        category: 5,
        title: "High Sovereign Debt Crowd-Out",
        victim: "Investment Banking / Goldman Sachs",
        impact: "Growing government debt issuance crowding out corporate debt markets, widening high-yield spreads.",
        difficulty: 3,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Pre-Emptive Capital Injection", desc: "Encourage corporate advisory clients to raise reserves before federal debt auctions flood markets." },
                { num: "Phase 2", title: "Private Credit Matching", desc: "Leverage dry powder from private credit pools to structure non-bank loans for middle-market companies." },
                { num: "Phase 3", title: "Structured Security Engineering", desc: "Design hybrid convertible bonds that mitigate high-yield premiums through prospective equity conversion." }
            ]
        }
    },
    {
        id: 15,
        category: 5,
        title: "Stagflationary Margin Compression",
        victim: "Packaging & Paper / WestRock",
        impact: "Low volume demand combined with rising production costs preventing price increases.",
        difficulty: 1,
        solutionType: "Unit Economic Optimization Roadmap",
        playbook: {
            title: "Unit Economic Optimization Playbook",
            steps: [
                { num: "Phase 1", title: "Production Plant Consolidation", desc: "Mothball inefficient mills and divert volume load to automated high-capacity facilities." },
                { num: "Phase 2", title: "Zero-Base Budgeting", desc: "Re-evaluate and build operational expense lines from scratch, cutting non-essential consultancy contracts." },
                { num: "Phase 3", title: "Value-Added Product Pivot", desc: "Shift product mix away from commodities to custom structural boxes carrying higher design premiums." }
            ]
        }
    },

    // --- CATEGORY 6: MARKETING, TRUST & BRAND REPUTATION (16-30) ---
    {
        id: 16,
        category: 6,
        title: "First-Party Data Deprivation (Cookie Sunset)",
        victim: "Consumer Packaged Goods / Procter & Gamble",
        impact: "Deprecation of third-party cookies by major browsers increasing customer acquisition cost (CAC) by 45%.",
        difficulty: 1,
        solutionType: "First-Party Ecosystem Networks blueprint",
        playbook: {
            title: "First-Party Ecosystem Playbook",
            steps: [
                { num: "Phase 1", title: "Zero-Party Data Integration", desc: "Implement gamified surveys, skin-care analyses, and value calculators on core landing hubs." },
                { num: "Phase 2", title: "Unified Customer ID System", desc: "Deploy cross-brand identity platforms to tie disparate email records into single marketing targets." },
                { num: "Phase 3", title: "Direct-to-Consumer Platforms", desc: "Establish direct subscription clubs providing exclusive early product access and utility loyalty bonuses." }
            ]
        }
    },
    {
        id: 17,
        category: 6,
        title: "Algorithmic Shadowban Vulnerability",
        victim: "DTC Cosmetics / Glossier",
        impact: "Changes in social platform algorithms cutting organic traffic by 60%, making organic reach unpredictable.",
        difficulty: 2,
        solutionType: "First-Party Ecosystem Networks blueprint",
        playbook: {
            title: "First-Party Ecosystem Playbook",
            steps: [
                { num: "Phase 1", title: "Private Community Creation", desc: "Establish brand-owned customer forums and invite-only Slack channels to build native relationships." },
                { num: "Phase 2", title: "Direct SMS & Email Scaling", desc: "Reprioritize budgets from social networks to list building, securing independent communication pipelines." },
                { num: "Phase 3", title: "Contextual Organic Hubs", desc: "Publish authoritative lifestyle blogs and educational guides optimized for direct search-engine lookup." }
            ]
        }
    },
    {
        id: 18,
        category: 6,
        title: "Deepfake Brand Sabotage",
        victim: "High-End Fashion / Balenciaga",
        impact: "Viral AI-generated deepfake images portraying the brand in a controversial light, causing direct sales drop.",
        difficulty: 1,
        solutionType: "Operational Transparency & Neutrality Guardrails",
        playbook: {
            title: "Operational Transparency Playbook",
            steps: [
                { num: "Phase 1", title: "Continuous Threat Web Scraping", desc: "Deploy social crawlers detecting AI-generated models, images, and speech referencing corporate marks." },
                { num: "Phase 2", title: "Verification Watermark System", desc: "Publish official assets using verifiable digital signatures (C2PA standard) to prove image source origins." },
                { num: "Phase 3", title: "Rapid PR Inoculation Protocol", desc: "Maintain pre-crafted legal cease-and-desist filings and debunk templates to deploy within 1 hour." }
            ]
        }
    },
    {
        id: 19,
        category: 6,
        title: "Ad Campaign Hijacking by Bots",
        victim: "Digital Media / BuzzFeed",
        impact: "Over 35% of digital advertising impressions served to non-human bot traffic, wasting millions in ad spend.",
        difficulty: 2,
        solutionType: "First-Party Ecosystem Networks blueprint",
        playbook: {
            title: "First-Party Ecosystem Playbook",
            steps: [
                { num: "Phase 1", title: "Private Marketplace (PMP) Buys", desc: "Stop open programmatic biddings and sign direct programmatic deals with vetted premium media publishers." },
                { num: "Phase 2", title: "Integrate Dynamic Ad Verification", desc: "Deploy fraud detection layers (DoubleVerify/IAS) that automatically block and refund bot impressions." },
                { num: "Phase 3", title: "Outcome-Based Billing Models", desc: "Stipulate ad network billing models tied strictly to business conversions rather than general impressions." }
            ]
        }
    },
    {
        id: 20,
        category: 6,
        title: "Counterfeit Product Saturation",
        victim: "Online Marketplace / Amazon",
        impact: "High volumes of counterfeit goods in the supply chain damaging brand trust and customer lifetime value.",
        difficulty: 2,
        solutionType: "Operational Transparency & Neutrality Guardrails",
        playbook: {
            title: "Operational Transparency Playbook",
            steps: [
                { num: "Phase 1", title: "Unique Unit-Level Tracing", desc: "Print distinct cryptographically signed QR/serial identifiers on every product box leaving manufacturing." },
                { num: "Phase 2", title: "Machine-Learning Image Audits", desc: "Deploy visual models scanning merchant listings to instantly flag trademark abuse and anomalies." },
                { num: "Phase 3", title: "Vetted Distributor Licensing", desc: "Restrict listings rights exclusively to certified distribution partners, banning grey-market wholesalers." }
            ]
        }
    },
    {
        id: 21,
        category: 6,
        title: "Disinformation Attack on Supply Chain",
        victim: "Agribusiness / Tyson Foods",
        impact: "Orchestrated social media rumors regarding contaminated livestock triggering product boycotts.",
        difficulty: 1,
        solutionType: "Operational Transparency & Neutrality Guardrails",
        playbook: {
            title: "Operational Transparency Playbook",
            steps: [
                { num: "Phase 1", title: "Real-Time Quality Logging", desc: "Upload independent safety test results and supply chain checklists onto an open public dashboard." },
                { num: "Phase 2", title: "Vouching by Third-Party Experts", desc: "Engage academic researchers and government inspectors to deliver independent, neutral reports." },
                { num: "Phase 3", title: "Direct Verification QR Codes", desc: "Add barcode references on grocery packaging that directly link to the livestock origin records." }
            ]
        }
    },
    {
        id: 22,
        category: 6,
        title: "Customer Acquisition Cost (CAC) Inflation",
        victim: "Direct-to-Consumer / Casper Sleep",
        impact: "Saturated paid social channels driving up CAC above customer lifetime value (LTV), making marketing unprofitable.",
        difficulty: 2,
        solutionType: "First-Party Ecosystem Networks blueprint",
        playbook: {
            title: "First-Party Ecosystem Playbook",
            steps: [
                { num: "Phase 1", title: "Gamified Referral Engine", desc: "Design high-reward client referral pathways that decrease dependency on premium social ads." },
                { num: "Phase 2", title: "Accessory Cross-Sell Bundles", desc: "Promote supplementary high-margin items to boost customer lifetime value on the initial checkout." },
                { num: "Phase 3", title: "Loyalty App Integration", desc: "Shift users to a dedicated client application, sending free push notifications to replace retargeting ads." }
            ]
        }
    },
    {
        id: 23,
        category: 6,
        title: "Brand Purpose Backlash (ESG Risks)",
        victim: "Beverage & Retail / Bud Light (Anheuser-Busch)",
        impact: "Inconsistent brand positioning triggering bi-partisan customer backlash, leading to a 10% market share loss.",
        difficulty: 1,
        solutionType: "Operational Transparency & Neutrality Guardrails",
        playbook: {
            title: "Operational Transparency Playbook",
            steps: [
                { num: "Phase 1", title: "Stakeholder-Led Alignment Auditing", desc: "Test sensitive marketing campaigns across a diverse range of core customer demographics prior to release." },
                { num: "Phase 2", title: "Objective Messaging Guardrails", desc: "Enforce strict guidelines prioritizing core utility benefits and product quality over ideological positions." },
                { num: "Phase 3", title: "Neutral Response Guidelines", desc: "Structure standard crisis scripts that avoid escalations and commit to serving all customer segments equally." }
            ]
        }
    },
    {
        id: 24,
        category: 6,
        title: "GenAI Answer Engine Erasure",
        victim: "Travel Booking / Expedia",
        impact: "Large Language Models (LLMs) summarizing travel options directly, bypassing organic web search traffic.",
        difficulty: 2,
        solutionType: "Deterministic AI Hybrid Models",
        playbook: {
            title: "Deterministic AI Hybrid Playbook",
            steps: [
                { num: "Phase 1", title: "Structured Schema Optimization", desc: "Publish hyper-detailed product schema markups optimized for LLM search crawler consumption." },
                { num: "Phase 2", title: "API Integration Contracts", desc: "Establish direct database integration agreements with leading search providers (OpenAI, Google) for accurate real-time values." },
                { num: "Phase 3", title: "Utility-Driven Native App Focus", desc: "Build advanced interactive features inside native applications to incentivize direct bookings over search." }
            ]
        }
    },
    {
        id: 25,
        category: 6,
        title: "Influencer Trust Default",
        victim: "Apparel & Fashion / Adidas",
        impact: "Key brand ambassador's erratic public behavior causing overnight stock price drop and costly contract terminations.",
        difficulty: 3,
        solutionType: "Operational Transparency & Neutrality Guardrails",
        playbook: {
            title: "Operational Transparency Playbook",
            steps: [
                { num: "Phase 1", title: "Rigid Morality Clauses", desc: "Insert immediate termination rights and financial clawbacks in all brand ambassador contracts." },
                { num: "Phase 2", title: "Decentralized Creator Mix", desc: "Distribute marketing budgets across hundreds of micro-influencers rather than a single massive celebrity." },
                { num: "Phase 3", title: "Independent Brand Assets", desc: "Scale up investments in brand-owned IP, fictional mascots, or digital models that carry zero character risks." }
            ]
        }
    },
    {
        id: 26,
        category: 6,
        title: "Corporate Greenwashing Accusations",
        victim: "Oil & Gas / BP",
        impact: "Environmental lawsuits and public campaigns targeting discrepancies between ESG claims and capital expenditure.",
        difficulty: 2,
        solutionType: "Operational Transparency & Neutrality Guardrails",
        playbook: {
            title: "Operational Transparency Playbook",
            steps: [
                { num: "Phase 1", title: "Third-Party CapEx Audits", desc: "Engage Big-4 accounting firms to audit green transition expenditures and verify accuracy of environmental statements." },
                { num: "Phase 2", title: "Data-Driven Ad Validation", desc: "Stop vague aspirational marketing claims and base carbon offset ads strictly on audited metrics." },
                { num: "Phase 3", title: "Regulatory Alignment Reviews", desc: "Align corporate target definitions with standard global reporting frameworks like CSRD and SEC rules." }
            ]
        }
    },
    {
        id: 27,
        category: 6,
        title: "Privacy Regulation Non-Compliance",
        victim: "Social Platforms / Meta",
        impact: "Fines under GDPR/CCPA for illegal tracking, restricting targeted advertising efficiency.",
        difficulty: 1,
        solutionType: "First-Party Ecosystem Networks blueprint",
        playbook: {
            title: "First-Party Ecosystem Playbook",
            steps: [
                { num: "Phase 1", title: "Global Consent Consolidation", desc: "Deploy universal consent preference settings that automatically sync permissions across all channels." },
                { num: "Phase 2", title: "Clean-Room Data Matching", desc: "Utilize secure multi-party clean rooms to combine demographic lists with advertisers without leaking records." },
                { num: "Phase 3", title: "Contextual Bidding Shifts", desc: "Diversify advertising parameters from individual user behavior toward contextual website topics." }
            ]
        }
    },
    {
        id: 28,
        category: 6,
        title: "Customer Service Automation Hallucinations",
        victim: "Logistics & Courier / FedEx",
        impact: "Customer support chatbot swearing or giving inaccurate price estimates, causing public embarrassment and PR storm.",
        difficulty: 3,
        solutionType: "Deterministic AI Hybrid Models",
        playbook: {
            title: "Deterministic AI Hybrid Playbook",
            steps: [
                { num: "Phase 1", title: "RAG Verification & Context Guardrails", desc: "Restrict customer response fields using vector search containing only approved product manuals." },
                { num: "Phase 2", title: "Real-Time Prompt Censorship", desc: "Insert LLM moderation filters that check questions and answers for swearing, policy violations, or hallucination cues." },
                { num: "Phase 3", title: "Deterministic Escape Hatch", desc: "Monitor chatbot frustration metrics and automatically route users to live staff when problems occur." }
            ]
        }
    },
    {
        id: 29,
        category: 6,
        title: "Paid Search Arbitrage Erosion",
        victim: "Lead Generation / LendingTree",
        impact: "Search engine changes prioritizing native sponsored blocks over organic or standard paid links, driving up bid costs.",
        difficulty: 3,
        solutionType: "First-Party Ecosystem Networks blueprint",
        playbook: {
            title: "First-Party Ecosystem Playbook",
            steps: [
                { num: "Phase 1", title: "Build Direct Utility Tools", desc: "Offer high-value interactive software (calculators, assessments) to encourage direct bookmarks." },
                { num: "Phase 2", title: "App Download Incentive Programs", desc: "Provide exclusive promotions or faster approvals for users installing native mobile applications." },
                { num: "Phase 3", title: "Multi-Channel Brand Awareness", desc: "Invest in podcast sponsorships, email newsletters, and offline ads to build top-of-mind brand recognition." }
            ]
        }
    },
    {
        id: 30,
        category: 6,
        title: "CEO Social Media Liability",
        victim: "Electric Vehicles / Tesla",
        impact: "Executive's partisan political posts driving customer churn in key metropolitan demographics.",
        difficulty: 2,
        solutionType: "Operational Transparency & Neutrality Guardrails",
        playbook: {
            title: "Operational Transparency Playbook",
            steps: [
                { num: "Phase 1", title: "Pre-Post Verification Screening", desc: "Establish a corporate communication team to review personal executive social media accounts." },
                { num: "Phase 2", title: "Separate Brand Messaging Channels", desc: "Invest aggressively in official company channels to focus public attention on product updates rather than individuals." },
                { num: "Phase 3", title: "Board Proxy Safeguards", desc: "Empower corporate governance boards to lock, remove, or flag accounts that impact share valuation." }
            ]
        }
    }
];

// --- STATE MANAGEMENT ---
let searchQuery = "";
let selectedDifficulty = "all"; // "all", 1 (Extreme), 2 (High), 3 (Moderate)
let activeTab = "dashboard"; // "dashboard", "matrix", "cases"

// --- DOM ELEMENTS ---
document.addEventListener("DOMContentLoaded", () => {
    // Initialize Dashboard UI
    initCharts();
    bindEvents();
    renderAll();
});

// --- BINDING EVENTS ---
function bindEvents() {
    // Search Box
    const searchInput = document.getElementById("global-search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderAll();
        });
    }

    // Difficulty Tier Buttons
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const tierVal = btn.dataset.tier;
            selectedDifficulty = tierVal === "all" ? "all" : parseInt(tierVal);
            renderAll();
        });
    });

    // Navigation Items
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");

            activeTab = item.dataset.tab;
            switchTab(activeTab);
        });
    });

    // Drawer Close Elements
    const drawerCloseBtn = document.getElementById("drawer-close");
    const drawerBackdrop = document.getElementById("drawer-backdrop");
    
    if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closePlaybookDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", closePlaybookDrawer);

    // Escape Key to Close Drawer
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closePlaybookDrawer();
    });
}

// --- TAB SWITCHER ---
function switchTab(tabId) {
    const sections = ["dashboard-section", "matrix-section", "case-studies-section"];
    sections.forEach(secId => {
        const el = document.getElementById(secId);
        if (el) {
            if (secId === `${tabId}-section` || (tabId === "dashboard" && secId !== "case-studies-section")) {
                el.style.display = "block";
            } else if (tabId === "cases" && secId === "case-studies-section") {
                el.style.display = "block";
            } else {
                el.style.display = "none";
            }
        }
    });

    // Custom alignment logic: 
    // When "Dashboard" is selected, we show both the metrics, threat tracker grids, and case studies at the bottom.
    // When "Matrix" is selected, we hide metrics/case studies and focus purely on the threat grid.
    // When "Cases" is selected, we focus purely on Case Studies.
    const metricsStrip = document.getElementById("metrics-strip");
    const threatMatrixSection = document.getElementById("matrix-section");
    const caseStudiesSection = document.getElementById("case-studies-section");

    if (tabId === "dashboard") {
        if (metricsStrip) metricsStrip.style.display = "grid";
        if (threatMatrixSection) threatMatrixSection.style.display = "block";
        if (caseStudiesSection) caseStudiesSection.style.display = "block";
    } else if (tabId === "matrix") {
        if (metricsStrip) metricsStrip.style.display = "none";
        if (threatMatrixSection) threatMatrixSection.style.display = "block";
        if (caseStudiesSection) caseStudiesSection.style.display = "none";
    } else if (tabId === "cases") {
        if (metricsStrip) metricsStrip.style.display = "none";
        if (threatMatrixSection) threatMatrixSection.style.display = "none";
        if (caseStudiesSection) caseStudiesSection.style.display = "block";
    }
}

// --- RENDER PIPELINE ---
function renderAll() {
    // Filter vulnerabilities
    const filtered = vulnerabilities.filter(item => {
        // Search Matching (Title, Corporate Victim, Solution Type)
        const matchSearch = 
            item.title.toLowerCase().includes(searchQuery) ||
            item.victim.toLowerCase().includes(searchQuery) ||
            item.solutionType.toLowerCase().includes(searchQuery);

        // Difficulty Matching
        const matchDifficulty = selectedDifficulty === "all" || item.difficulty === selectedDifficulty;

        return matchSearch && matchDifficulty;
    });

    renderThreatTracker(filtered);
    updateMetricsCount(filtered);
}

// --- RENDER THREAT TRACKER COLUMNS ---
function renderThreatTracker(items) {
    const leftCol = document.getElementById("category-5-list");
    const rightCol = document.getElementById("category-6-list");

    if (!leftCol || !rightCol) return;

    leftCol.innerHTML = "";
    rightCol.innerHTML = "";

    // Separate based on category
    const cat5Items = items.filter(i => i.category === 5);
    const cat6Items = items.filter(i => i.category === 6);

    // Render Category 5
    if (cat5Items.length === 0) {
        leftCol.innerHTML = renderEmptyState("No macro threats match criteria.");
    } else {
        cat5Items.forEach(item => {
            leftCol.appendChild(createThreatCardElement(item));
        });
    }

    // Render Category 6
    if (cat6Items.length === 0) {
        rightCol.innerHTML = renderEmptyState("No brand/marketing threats match criteria.");
    } else {
        cat6Items.forEach(item => {
            rightCol.appendChild(createThreatCardElement(item));
        });
    }

    // Update Counts on UI
    const count5 = document.getElementById("cat5-count");
    const count6 = document.getElementById("cat6-count");
    if (count5) count5.innerText = `${cat5Items.length} listed`;
    if (count6) count6.innerText = `${cat6Items.length} listed`;
}

// --- CREATE THREAT CARD ELEMENT ---
function createThreatCardElement(item) {
    const card = document.createElement("div");
    
    // Determine borders based on difficulty
    let borderClass = "border-emerald";
    let difficultyText = "Tier 3: Moderate";
    if (item.difficulty === 1) {
        borderClass = "border-crimson";
        difficultyText = "Tier 1: Extreme";
    } else if (item.difficulty === 2) {
        borderClass = "border-amber";
        difficultyText = "Tier 2: High";
    }

    card.className = `threat-card ${borderClass}`;
    
    card.innerHTML = `
        <div>
            <div class="card-top">
                <h4 class="vulnerability-title">${item.title}</h4>
                <span class="badge tier-${item.difficulty}">${difficultyText}</span>
            </div>
            <div class="archetype-row">
                <span class="archetype-label">Victim:</span>
                <span class="archetype-value">${item.victim}</span>
            </div>
            <p class="impact-statement">${item.impact}</p>
        </div>
        <div class="card-footer">
            <span class="solution-type-pill">${getShortSolutionName(item.solutionType)}</span>
            <button class="playbook-action-btn">
                <span>Playbook</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </button>
        </div>
    `;

    // Click handler to open Drawer
    card.addEventListener("click", () => {
        openPlaybookDrawer(item);
    });

    return card;
}

function getShortSolutionName(type) {
    if (type.includes("Unit Economic")) return "Unit Economics";
    if (type.includes("First-Party")) return "First-Party Network";
    if (type.includes("Transparency")) return "Neutrality Guardrails";
    if (type.includes("Deterministic")) return "Deterministic AI";
    return type;
}

function renderEmptyState(msg) {
    return `
        <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <h5 class="empty-title">No Incidents Found</h5>
            <p class="empty-desc">${msg}</p>
        </div>
    `;
}

// --- METRICS UPDATE ---
function updateMetricsCount(filtered) {
    // We update high-level metrics based on the database
    const totalT1 = filtered.filter(i => i.difficulty === 1).length;
    const totalT2 = filtered.filter(i => i.difficulty === 2).length;
    const totalT3 = filtered.filter(i => i.difficulty === 3).length;
    
    // Dynamic index adjustment simulation
    const corporateDebtIndexVal = document.getElementById("metric-debt-val");
    const consumerSentimentVal = document.getElementById("metric-consumer-val");
    const platformVulnerabilityVal = document.getElementById("metric-platform-val");
    const brandTrustVal = document.getElementById("metric-brand-val");

    // Dynamic calculations based on matching counts to feel live
    if (corporateDebtIndexVal) {
        const debtStress = 50 + (totalT1 * 2.5) + (totalT2 * 1.2);
        corporateDebtIndexVal.innerText = `${debtStress.toFixed(1)}%`;
    }
    if (consumerSentimentVal) {
        const sentiment = 85 - (totalT1 * 1.8) - (totalT2 * 0.9);
        consumerSentimentVal.innerText = `${sentiment.toFixed(1)}`;
    }
    if (platformVulnerabilityVal) {
        const platVun = 40 + (filtered.filter(i => i.category === 6).length * 3.1);
        platformVulnerabilityVal.innerText = `${platVun.toFixed(1)}%`;
    }
    if (brandTrustVal) {
        const trustVol = 30 + (totalT1 * 3.5) + (totalT2 * 1.5);
        brandTrustVal.innerText = `${trustVol.toFixed(1)}%`;
    }
}

// --- OPEN / CLOSE PLAYBOOK DRAWER ---
function openPlaybookDrawer(item) {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById("drawer");
    
    if (!backdrop || !drawer) return;

    // Populate drawer elements
    document.getElementById("drawer-title").innerText = item.title;
    document.getElementById("drawer-victim").innerText = item.victim;
    document.getElementById("drawer-impact").innerText = item.impact;
    document.getElementById("drawer-solution-title").innerText = item.playbook.title;
    
    // Set Difficulty Badge
    const diffBadge = document.getElementById("drawer-difficulty-badge");
    diffBadge.className = `badge tier-${item.difficulty}`;
    diffBadge.innerText = item.difficulty === 1 ? "Tier 1: Extreme" : item.difficulty === 2 ? "Tier 2: High" : "Tier 3: Moderate";

    // Set Category Tag
    document.getElementById("drawer-category-val").innerText = item.category === 5 ? "Category 5 - Macroeconomics" : "Category 6 - Brand & Trust";
    document.getElementById("drawer-framework-val").innerText = item.solutionType;

    // Populate steps list
    const stepsList = document.getElementById("drawer-steps-list");
    stepsList.innerHTML = "";
    item.playbook.steps.forEach(step => {
        const li = document.createElement("li");
        li.className = "roadmap-step";
        li.innerHTML = `
            <div class="step-num">${step.num}</div>
            <div class="step-title">${step.title}</div>
            <div class="step-desc">${step.desc}</div>
        `;
        stepsList.appendChild(li);
    });

    // Show drawer
    backdrop.classList.add("open");
    drawer.classList.add("open");
}

function closePlaybookDrawer() {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById("drawer");
    
    if (backdrop) backdrop.classList.remove("open");
    if (drawer) drawer.classList.remove("open");
}

// --- INITIALIZE CHARTS (CUSTOM SVG SPARK-LINES) ---
function initCharts() {
    const sparklineElements = document.querySelectorAll(".metric-chart");
    
    const datasets = {
        "debt-chart": [42, 45, 52, 58, 62, 70, 72.4],
        "consumer-chart": [75, 72, 70, 68, 64, 62, 61.2],
        "platform-chart": [52, 58, 65, 63, 72, 80, 84.1],
        "brand-chart": [35, 42, 50, 48, 55, 62, 68.5]
    };

    sparklineElements.forEach(container => {
        const chartId = container.dataset.chart;
        const data = datasets[chartId];
        if (!data) return;

        // Render SVG Sparkline
        const svg = createSparklineSVG(data, chartId);
        container.appendChild(svg);
    });
}

function createSparklineSVG(points, id) {
    const width = 250;
    const height = 40;
    
    const maxVal = Math.max(...points) * 1.1;
    const minVal = Math.min(...points) * 0.9;
    const range = maxVal - minVal;
    
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("preserveAspectRatio", "none");
    
    const xStep = width / (points.length - 1);
    
    // Build path coordinates
    let pathD = "";
    let fillD = `M 0 ${height}`;
    
    const mappedPoints = points.map((p, index) => {
        const x = index * xStep;
        const y = height - ((p - minVal) / range) * (height - 6) - 3; // buffer top/bottom
        return { x, y };
    });

    mappedPoints.forEach((p, index) => {
        if (index === 0) {
            pathD += `M ${p.x} ${p.y}`;
        } else {
            // Cubic curve styling for extra premium feel
            const prev = mappedPoints[index - 1];
            const cp1x = prev.x + xStep / 2;
            const cp1y = prev.y;
            const cp2x = p.x - xStep / 2;
            const cp2y = p.y;
            pathD += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p.x} ${p.y}`;
        }
        fillD += ` L ${p.x} ${p.y}`;
    });

    fillD += ` L ${width} ${height} Z`;

    // Choose color based on trend/theme
    let strokeColor = "var(--primary)";
    let gradientStart = "rgba(99, 102, 241, 0.25)";
    if (id === "consumer-chart") {
        strokeColor = "var(--emerald)";
        gradientStart = "rgba(16, 185, 129, 0.25)";
    } else if (id === "debt-chart" || id === "platform-chart" || id === "brand-chart") {
        strokeColor = "var(--crimson)";
        gradientStart = "rgba(239, 68, 68, 0.25)";
    }

    // Gradient definition
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    const linearGradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
    const gradId = `grad-${id}`;
    linearGradient.setAttribute("id", gradId);
    linearGradient.setAttribute("x1", "0%");
    linearGradient.setAttribute("y1", "0%");
    linearGradient.setAttribute("x2", "0%");
    linearGradient.setAttribute("y2", "100%");

    const stop1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop1.setAttribute("offset", "0%");
    stop1.setAttribute("stop-color", strokeColor);
    stop1.setAttribute("stop-opacity", "0.3");

    const stop2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop2.setAttribute("offset", "100%");
    stop2.setAttribute("stop-color", strokeColor);
    stop2.setAttribute("stop-opacity", "0.0");

    linearGradient.appendChild(stop1);
    linearGradient.appendChild(stop2);
    defs.appendChild(linearGradient);
    svg.appendChild(defs);

    // Area Fill
    const fillPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    fillPath.setAttribute("d", fillD);
    fillPath.setAttribute("fill", `url(#${gradId})`);
    svg.appendChild(fillPath);

    // Line Path
    const linePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    linePath.setAttribute("d", pathD);
    linePath.setAttribute("fill", "none");
    linePath.setAttribute("stroke", strokeColor);
    linePath.setAttribute("stroke-width", "2");
    svg.appendChild(linePath);

    // Spark dot at end
    const lastP = mappedPoints[mappedPoints.length - 1];
    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", lastP.x);
    dot.setAttribute("cy", lastP.y);
    dot.setAttribute("r", "3");
    dot.setAttribute("fill", strokeColor);
    svg.appendChild(dot);

    return svg;
}
