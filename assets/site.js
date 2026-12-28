const ORG = "https://github.com/projecthellhound/";
const ANIME = window.anime || null;

// Team members for avatar mapping
const people = {
  l4zz3rj0d: { name: "l4zz3rj0d", gh: "l4zz3rj0d" },
  abinav:    { name: "Abinav3ac", gh: "Abinav3ac" },
  ghost:     { name: "L33TxGH05T", gh: "L33TxGH05T" },
  h3xiee:    { name: "H3xiee", gh: "H3xiee" }
};

// Priority ordered public projects with glyphs, stats, and capability tags
const projects = [
  {
    repo: "Hellhound-Spider",
    name: "Hellhound Spider",
    glyph: "HS",
    logo: "assets/tools/spider.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "l4zz3rj0d",
    tagline: "High-speed dual-engine crawler mapping SPA endpoints, hidden parameters, and forms with zero blind spots.",
    quickCmd: "pip install hellhound-spider",
    installMethods: [
      { key: "pip", label: "pip / uv", cmd: "pip install hellhound-spider" },
      { key: "curl", label: "cURL One-Liner", cmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/Hellhound-Spider/main/install.sh | bash" },
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/Hellhound-Spider.git && cd Hellhound-Spider && ./install.sh" }
    ],
    stats: [
      { label: "Engines", val: "Async HTTP + Chromium" },
      { label: "Coverage", val: "Traditional + SPA DOM" },
      { label: "Piping", val: "httpx / ffuf / nuclei" }
    ],
    overview: "Hellhound Spider is an autonomous high-concurrency reconnaissance crawler engineered for modern web applications. It features dual extraction engines: an ultra-fast asynchronous HTTP engine for classic web endpoints, and an automated headless Chromium (Playwright/Patchright) engine for client-rendered Single-Page Applications (React, Angular, Vue).\n\nIt dynamically intercepts XHR/fetch POST requests, captures body parameters, performs hierarchical directory ancestor walking, parses robots.txt/sitemaps, and streams output directly into httpx and other bug bounty pipelines.",
    why: "Modern targets rely heavily on client-side JS rendering where standard scrapers fail. You cannot test what you haven't discovered. Hellhound Spider eliminates crawler blind spots automatically.",
    caps: ["Dual-Engine (HTTP + Chromium)", "SPA / DOM Event Crawl", "XHR & Fetch Parameter Intercept", "Ancestor Path Walking", "PyPI CLI Package"]
  },
  {
    repo: "bounty-hunter",
    name: "Bounty Hunter (Community)",
    glyph: "BH",
    logo: "assets/tools/bounty-hunter.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "l4zz3rj0d",
    status: "Open Source · AGPL-3.0",
    tagline: "Modular open-source AI recon partner & offensive testing assistant — scoped discovery, OSINT, and custom payload generation built for community extension.",
    quickCmd: "git clone https://github.com/projecthellhound/bounty-hunter.git && cd bounty-hunter && python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && pip install -e .",
    installMethods: [
      { key: "git", label: "git clone + venv", cmd: "git clone https://github.com/projecthellhound/bounty-hunter.git && cd bounty-hunter && python3 -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && pip install -e ." },
      { key: "toolchain", label: "Recon Binaries", cmd: "go install github.com/projectdiscovery/pdtm/cmd/pdtm@latest && pdtm -ia" }
    ],
    stats: [
      { label: "Edition & License", val: "Community · AGPL-3.0" },
      { label: "Architecture", val: "Modular Tool Dispatch" },
      { label: "LLM Backends", val: "NVIDIA NIM / Ollama / APIs" }
    ],
    overview: "Bounty Hunter (Community) is the open-source, modular Beast edition (AGPL-3.0) built as an AI recon partner and offensive testing assistant. Because every capability lives in a clean module registry and dispatch pipeline, anyone in the community can extend it with custom scanners, exploit modules, validation hooks, or whatever offensive workflows they want to build.\n\nOut of the box, it chains scoped subdomain/port/content/JS reconnaissance and passive OSINT with AI-assisted payload, script, and PoC generation for authorized testing — protected by an unconditional code-level scope gate, per-host rate limiter, circuit breaker, and deduplication guard. Works inside an interactive TUI with free NVIDIA NIM credits, offline Ollama models, Claude, Gemini, or OpenAI.",
    why: "Researchers need a transparent, extensible AI workbench they truly own. Keeping Beast's modular core open source lets the community freely audit the guardrails and grow the platform back into custom exploitation workflows.",
    caps: ["Modular Core (Extend to Exploitation)", "Scoped Recon, JS & Passive OSINT", "Payload, Script & PoC Generation", "Unconditional Scope & Rate Guards", "NVIDIA NIM / Ollama / Multi-LLM"]
  },
  {
    repo: "JARVIS",
    name: "JARVIS",
    glyph: "JV",
    logo: "assets/tools/jarvis.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "l4zz3rj0d",
    status: "Active development",
    tagline: "Autonomous tactical OSINT specialist and personal intelligence framework with multi-source pivoting.",
    quickCmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/JARVIS/main/install.sh | bash",
    installMethods: [
      { key: "curl", label: "cURL One-Liner", cmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/JARVIS/main/install.sh | bash" },
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/JARVIS.git && cd JARVIS && cp config.yaml.example config.yaml && ./install.sh" }
    ],
    stats: [
      { label: "Registry Scans", val: "300+ Platforms" },
      { label: "Telemetry", val: "ADS-B Flight & Geointel" },
      { label: "Interfaces", val: "Desktop GUI + CLI" }
    ],
    overview: "J.A.R.V.I.S. (Just A Rather Very Intelligent System) is an authoritative, autonomous OSINT powerhouse. It performs deep multi-platform username scans across 300+ platforms, multi-vector entity pivoting (email to GitHub to commit history to PGP), WHOIS/DNS mapping, historical breach telemetry, and real-time military ADS-B flight tracking.\n\nAll intelligence is bound by strict anti-hallucination grounding onto a persistent target blackboard (cases/<target>/) with 2D/3D topology graphing and exportable intelligence dossiers.",
    why: "OSINT usually requires switching between dozens of disjointed tools and sites. JARVIS consolidates cross-source correlation, verification, and tactical reporting into a unified intelligence officer.",
    caps: ["300+ Service Username Scans", "Multi-Vector Entity Pivoting", "Military ADS-B Tracking", "PyWebView GUI + Terminal CLI", "Exportable Dossiers"]
  },
  {
    repo: "cmdmap",
    name: "CMDMap",
    glyph: "CM",
    logo: "assets/tools/cmdmap.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "l4zz3rj0d",
    tagline: "Command injection detection engine for modern web architectures with multi-tier AST verification.",
    quickCmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/cmdmap/main/install.sh | bash",
    installMethods: [
      { key: "curl", label: "cURL One-Liner", cmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/cmdmap/main/install.sh | bash" },
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/cmdmap.git && cd cmdmap && ./install.sh" }
    ],
    stats: [
      { label: "Specialization", val: "Command Injection" },
      { label: "Verification", val: "Multi-Tier AST" },
      { label: "Precision", val: "Zero False Positives" }
    ],
    overview: "CMDMap is a specialized command injection detector engineered to replace crude string-matching scanners. It incorporates multi-tier verification: behavioral timing analysis, out-of-band echo callbacks, and response AST verification to confirm that code was genuinely executed by the host operating system.\n\nDesigned for integration into continuous testing pipelines and bug bounty reconnaissance stacks.",
    why: "Generic vulnerability scanners flood engineers with thousands of false positives for command injection. CMDMap verifies every execution before alerting.",
    caps: ["Multi-Tier Verification", "Time-Based & OOB Detection", "AST Flow Analysis", "Zero False Positive Filter", "CLI & Pipeline Ready"]
  },
  {
    repo: "X5Sentry",
    name: "X5Sentry",
    glyph: "X5",
    logo: "assets/tools/x5sentry.png",
    fit: "cover",
    cat: "Offensive security",
    creator: "ghost",
    tagline: "AI-driven autonomous XSS hunter with filter classification and headless browser execution proof.",
    quickCmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/X5Sentry/main/install.sh | bash",
    installMethods: [
      { key: "curl", label: "cURL One-Liner", cmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/X5Sentry/main/install.sh | bash" },
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/X5Sentry.git && cd X5Sentry && ./install.sh" }
    ],
    stats: [
      { label: "Engine", val: "Adaptive State Machine" },
      { label: "Validation", val: "Playwright Headless" },
      { label: "Listener", val: "Embedded OOB Blind XSS" }
    ],
    overview: "X5Sentry is an AI-driven autonomous XSS hunter and exploit generator. Rather than blindly firing static wordlists, it analyzes reflection contexts, classifies input filters, and dynamically computes state-machine bypass sequences.\n\nCrucially, it executes payloads inside a Playwright headless browser to confirm DOM execution in real time, and provides an embedded Out-Of-Band (OOB) listener for blind XSS callbacks.",
    why: "A reflected character is not a vulnerability until payload execution succeeds. X5Sentry eliminates theoretical bugs and provides indisputable browser execution proof.",
    caps: ["Filter Classification Engine", "State-Machine Bypass Generator", "Playwright Execution Proof", "Blind XSS OOB Listener", "Hellhound Spider Integration"]
  },
  {
    repo: "JARVIS-Mobile",
    name: "JARVIS Mobile",
    glyph: "JM",
    logo: "assets/tools/jarvis-mobile.png",
    fit: "contain",
    cat: "Everyday apps",
    creator: "l4zz3rj0d",
    status: "Active development",
    tagline: "Tactical Flutter/Dart companion extending JARVIS intelligence operations to mobile devices.",
    quickCmd: "git clone https://github.com/projecthellhound/JARVIS-Mobile.git",
    installMethods: [
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/JARVIS-Mobile.git && cd JARVIS-Mobile && flutter pub get && flutter run" }
    ],
    stats: [
      { label: "Framework", val: "Flutter / Dart" },
      { label: "Platform", val: "Android & iOS" },
      { label: "Sync", val: "Live Case Telemetry" }
    ],
    overview: "JARVIS Mobile is the handheld field client for the JARVIS intelligence framework. Engineered in Flutter/Dart for cross-platform mobile performance, it connects directly to your JARVIS backend instance to display live target blackboards, real-time ADS-B airspace alerts, and quick OSINT lookups while in the field.",
    why: "Intelligence operations and threat monitoring don't pause when you step away from your workstation. JARVIS Mobile keeps mission data at your fingertips.",
    caps: ["Live Blackboard Sync", "Mobile OSINT Lookups", "Real-Time Airspace Alerts", "Cross-Platform Mobile", "Secure Encrypted Transport"]
  },
  {
    repo: "Agent389",
    name: "Agent389",
    glyph: "A3",
    logo: "assets/tools/agent389.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "abinav",
    tagline: "Autonomous LDAP and Active Directory security toolkit for directory enumeration and injection.",
    quickCmd: "git clone https://github.com/projecthellhound/Agent389.git",
    installMethods: [
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/Agent389.git && cd Agent389 && pip install -r requirements.txt" }
    ],
    stats: [
      { label: "Protocol", val: "LDAP / LDAPS (Port 389/636)" },
      { label: "Domain", val: "Active Directory" },
      { label: "Capabilities", val: "Blind Injection & Dump" }
    ],
    overview: "Agent389 is an offensive security agent built specifically for LDAP directory auditing and injection exploitation. Named after LDAP's standard port 389, it audits directory configurations, detects blind LDAP injection vectors in web interfaces, and automates attribute extraction across Active Directory and OpenLDAP systems.",
    why: "LDAP security receives significantly less open-source tooling attention compared to SQL or web vulnerabilities, despite being the backbone of enterprise authentication. Agent389 fills this operational void.",
    caps: ["Blind LDAP Injection Fuzzing", "Active Directory Object Dumping", "Filter Syntax Manipulation", "Null & Anonymous Bind Audits", "Encrypted LDAPS Support"]
  },
  {
    repo: "Constant",
    name: "Constant",
    glyph: "CS",
    logo: "assets/tools/constant.png",
    fit: "contain",
    cat: "Everyday apps",
    creator: "abinav",
    tagline: "Minimalist habit and focus consistency tracker engineered with behavioral analytics.",
    quickCmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/Constant/main/install.sh | bash",
    installMethods: [
      { key: "curl", label: "cURL One-Liner", cmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/Constant/main/install.sh | bash" },
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/Constant.git && cd Constant && ./install.sh" }
    ],
    stats: [
      { label: "Category", val: "Productivity / Focus" },
      { label: "Telemetry", val: "Consistency Analytics" },
      { label: "Design", val: "Minimalist Terminal/Web" }
    ],
    overview: "Constant is a focused habit tracking and personal discipline system designed for developers and researchers. It discards gamified distractions in favor of clean daily logging, consistency heatmaps, and AI-assisted behavioral feedback to sustain deep-work routines over months and years.",
    why: "Building complex software and conducting security research requires relentless, unglamorous daily consistency. Constant provides the minimal structure to sustain it.",
    caps: ["Distraction-Free Logging", "Habit Streak Analytics", "AI Discipline Telemetry", "Local-First Storage", "Developer Workflow Sync"]
  },
  {
    repo: "HellCorp",
    name: "HellCorp",
    glyph: "HC",
    logo: "assets/tools/hellcorp.png",
    fit: "contain",
    cat: "Training labs",
    creator: "abinav",
    tagline: "HellCorp Global Enterprise (HGE) — an intentionally vulnerable enterprise training range.",
    quickCmd: "docker compose up -d",
    installMethods: [
      { key: "docker", label: "Docker Compose", cmd: "docker compose up -d" },
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/HellCorp.git && cd HellCorp && npm install && npm start" }
    ],
    stats: [
      { label: "Architecture", val: "Enterprise Multi-Tier" },
      { label: "Target Lab", val: "Corporate Active Directory" },
      { label: "Vulnerabilities", val: "Modern Enterprise Vectors" }
    ],
    overview: "HellCorp Global Enterprise (HGE) is a realistic, intentionally vulnerable simulated corporation built as an open-source offensive training range. Unlike artificial CTF challenges, HellCorp models corporate internal infrastructure: Active Directory trusts, internal ticketing systems, vulnerable microservices, and misconfigured IAM privileges.",
    why: "Security researchers and red teams need safe, legal, and authentic environments to battle-test exploit chains and autonomous agents before touching production targets.",
    caps: ["Enterprise Topology Simulation", "Multi-Stage Attack Paths", "Containerized Deployment", "Realistic Misconfigurations", "Red & Blue Proving Ground"]
  },
  {
    repo: "Spectre",
    name: "Spectre",
    glyph: "SP",
    logo: "assets/tools/spectre.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "abinav",
    tagline: "Intelligent DNS threat telemetry for detecting data exfiltration, covert tunneling, and C2 channels.",
    quickCmd: "git clone https://github.com/projecthellhound/Spectre.git",
    installMethods: [
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/Spectre.git && cd Spectre && pip install -r requirements.txt" }
    ],
    stats: [
      { label: "Protocol", val: "DNS / DoH / DoT" },
      { label: "Detection", val: "Entropy & Query Timing" },
      { label: "Analysis", val: "C2 & Tunneling Signatures" }
    ],
    overview: "Spectre is an intelligent DNS threat detection and telemetry engine. It monitors DNS traffic patterns in real time, detecting covert data exfiltration, protocol tunneling (iodine, dnscat2), high-entropy subdomain generation (DGA), and low-and-slow Command & Control (C2) beaconing that bypass standard perimeter firewalls.",
    why: "DNS is nearly always permitted outbound by corporate firewalls, making it the preferred fallback channel for sophisticated adversaries and malware exfiltration. Spectre provides immediate visibility into covert DNS activity.",
    caps: ["Shannon Entropy Query Analysis", "DNS Tunneling Protocol Signatures", "Covert C2 Beacon Detection", "Real-Time Query Telemetry", "PCAP & Live Interface Capture"]
  },
  {
    repo: "CrossForge",
    name: "CrossForge",
    glyph: "CF",
    logo: "assets/tools/crossforge.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "abinav",
    tagline: "Semi-autonomous CSRF vulnerability assessment & browser-mediated cross-origin validation agent.",
    quickCmd: "git clone https://github.com/projecthellhound/CrossForge.git",
    installMethods: [
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/CrossForge.git && cd CrossForge && pip install -r requirements.txt" }
    ],
    stats: [
      { label: "Version", val: "v4.0.0 (7-Stage Workflow)" },
      { label: "Analysis", val: "Token, Origin & Cookie Audit" },
      { label: "Validation", val: "Browser Cross-Origin Proof" }
    ],
    overview: "CrossForge is a semi-autonomous CSRF vulnerability assessment and validation agent built around a 7-stage offensive pipeline. It performs endpoint discovery, CSRF token entropy & binding inspection, SameSite cookie security auditing, and origin header bypass checks.\n\nTo eliminate theoretical false positives, CrossForge executes browser-mediated cross-origin state-change validation to confirm real CSRF exploitability.",
    why: "Automated scanners frequently misclassify anti-CSRF defenses or miss complex SameSite/CORS interactions. CrossForge proves real cross-origin impact in headless browsers.",
    caps: ["7-Stage CSRF Pipeline", "Token & Origin Header Analysis", "Cookie & SameSite Auditing", "Browser-Mediated PoC Validation", "Endpoint Discovery"]
  },
  {
    repo: "Oryn",
    name: "Oryn",
    glyph: "OR",
    logo: "assets/tools/oryn.png",
    fit: "contain",
    isPrivate: true,
    cat: "Private & In Dev",
    creator: "h3xiee",
    status: "Private / Active Dev",
    tagline: "Autonomous engineering assistant grounded in curated knowledge — plans, edits code, runs tests, and verifies fixes.",
    stats: [
      { label: "Domain", val: "Autonomous Systems" },
      { label: "Execution", val: "Shell + Code Verification" },
      { label: "Availability", val: "Private Repository" }
    ],
    overview: "Oryn is a persistent, autonomous execution system that talks like a senior engineer and builds like one too. Ask it a question and it answers from real, curated knowledge. Give it a goal and it plans the work, writes and edits real code, runs tests, diagnoses failures, fixes them, and only calls the job done once the result is actually verified.",
    why: "Unverified code generation creates brittle systems. Oryn couples curated engineering knowledge with deterministic test-and-fix execution loops.",
    caps: ["Grounded Knowledge Retrieval", "Autonomous Planning & Edits", "Test-Driven Verification", "Iterative Failure Diagnosis", "Private R&D"]
  },
  {
    repo: "Ghost",
    name: "Ghost ASM",
    glyph: "GH",
    logo: "assets/tools/ghost.png",
    fit: "contain",
    isPrivate: true,
    cat: "Private & In Dev",
    status: "Proprietary / In Dev",
    tagline: "Continuous Attack Surface Mapper & Exposure Intelligence platform engineered with TriOps Security.",
    stats: [
      { label: "Developer", val: "TriOps Security" },
      { label: "Scope", val: "External ASM & Shadow IT" },
      { label: "Availability", val: "Private Enterprise" }
    ],
    overview: "An attack surface management tool engineered by TriOps Security. Continuously maps internet-facing assets, subdomains, shadow IT infrastructure, and exposures to give organizations real-time visibility before attackers find weaknesses.",
    why: "External perimeters change daily across cloud accounts and subsidiaries. Ghost provides continuous exposure inventory without manual recon lag.",
    caps: ["Continuous Asset Discovery", "Shadow IT Mapping", "Exposure Correlation", "TriOps Enterprise Integration", "Private Platform"]
  },
  {
    repo: "Roxz",
    name: "Roxz",
    glyph: "RX",
    logo: "assets/tools/roxz.png",
    fit: "contain",
    isPrivate: true,
    cat: "Private & In Dev",
    creator: "l4zz3rj0d",
    status: "Private / Active Dev",
    tagline: "Geospatial & OSINT intelligence platform uniting linked 3D terrain, entity graphs, and Admiralty grading.",
    stats: [
      { label: "Workspace", val: "3D Cesium + Graph + Timeline" },
      { label: "Intelligence", val: "Admiralty A-F x 1-6" },
      { label: "Availability", val: "Private Repository" }
    ],
    overview: "A desktop geospatial and OSINT intelligence workspace tracking aircraft, vessels, satellites, geo-events, and digital infrastructure side by side across a linked 3D Cesium globe, entity graph, and timeline. Preserves every source claim with payload provenance, Admiralty A-F x 1-6 grading, and offline streaming voice control.",
    why: "Analysts need strict provenance tracking and offline operational control across multi-domain geospatial and cyber telemetry.",
    caps: ["3D Cesium Intelligence Globe", "Linked Entity Graph & Timeline", "Payload Provenance & Grading", "Offline Voice Workspace", "Private Repository"]
  },
  {
    repo: "Sentinal",
    name: "Sentinel",
    glyph: "SN",
    logo: "assets/tools/sentinal.png",
    fit: "contain",
    isPrivate: true,
    cat: "Private & In Dev",
    creator: "abinav",
    status: "Private / In Dev",
    tagline: "Semi-autonomous cloud SSRF & protocol smuggling engine targeting IMDSv1/v2, gopher/dict, and DNS rebinding.",
    stats: [
      { label: "Focus", val: "Cloud IMDS & Protocol Smuggling" },
      { label: "Vectors", val: "AWS / GCP / Azure / K8s etcd" },
      { label: "Availability", val: "Private Repository" }
    ],
    overview: "Sentinel is under active private development. It systematically probes parameters, headers, and API endpoints for internal network routing — specializing in cloud metadata service enumeration (AWS IMDSv1/v2, GCP, Azure, Kubernetes etcd), protocol smuggling (gopher/dict), and DNS rebinding attacks.",
    why: "Cloud SSRF flaws frequently unlock high-privilege IAM credentials and internal clusters when tested past naive perimeter IP filters.",
    caps: ["AWS IMDSv1/v2 Token Extraction", "GCP & Azure Metadata Probing", "Gopher/Dict Protocol Smuggling", "DNS Rebinding Engine", "Private R&D"]
  },
  {
    repo: "Reaper",
    name: "Reaper",
    glyph: "RP",
    logo: "assets/tools/reaper.png",
    fit: "contain",
    isPrivate: true,
    cat: "Private & In Dev",
    creator: "l4zz3rj0d",
    status: "Private / VAPT R&D",
    tagline: "Structured VAPT automation platform built on top of Bounty Hunter (Beast) for enterprise engagements — not bug bounty hunting.",
    stats: [
      { label: "Foundation", val: "Bounty Hunter (Beast)" },
      { label: "Focus", val: "Scoped VAPT Audits" },
      { label: "Availability", val: "Private Repository" }
    ],
    overview: "Reaper is a private offensive security platform engineered on top of the Bounty Hunter (Beast) autonomous execution engine, purposefully adapted for formal Vulnerability Assessment and Penetration Testing (VAPT) rather than bug bounty hunting.\n\nInstead of optimizing solely for standalone bounty findings across public programs, Reaper conducts methodical, full-scope testing across enterprise applications, internal services, and authenticated role boundaries — producing structured audit verification and remediation-ready evidence.",
    why: "Bounty Hunter (Beast) optimizes for high-severity standalone bug bounty findings, while enterprise VAPT demands complete asset coverage, role-matrix validation, and auditable assessment reporting.",
    caps: ["Built on Bounty Hunter (Beast)", "Full-Scope VAPT Automation", "Authenticated Role Coverage", "Structured VAPT Evidence", "Private R&D"]
  },
  {
    repo: "bounty-hunter-enterprise",
    name: "Bounty Hunter (Enterprise)",
    glyph: "BE",
    logo: "assets/tools/bounty-hunter.png",
    fit: "contain",
    isPrivate: true,
    cat: "Private & In Dev",
    creator: "l4zz3rj0d",
    status: "Private / Commercial Launch Soon",
    privatePath: "Private — TriOps Security Commercial Edition",
    privateStatusText: "Private / Commercial Launch Soon (TriOps Security)",
    privateNotice: "Private Enterprise Product — Evolved from open-source Beast and maintained privately for TriOps Security ahead of its upcoming commercial launch.",
    externalUrl: "https://triopsecurity.com/",
    externalLabel: "TriOps Security Portal",
    tagline: "Full autonomous bug bounty & attack-chaining engine built privately for TriOps Security — recon → exploit → verify → report with Desktop GUI & The Brain.",
    stats: [
      { label: "Commercial Wing", val: "TriOps Security" },
      { label: "Training Base", val: "15k+ Disclosed H1 Reports" },
      { label: "Surfaces", val: "Desktop GUI + Brain + TUI + CI" }
    ],
    overview: "Bounty Hunter (Enterprise) is the private commercial edition of Beast engineered for TriOps Security ahead of its upcoming commercial launch. While the open-source Community edition gives researchers a modular AI recon core to build on, the Enterprise platform houses the full proprietary autonomous exploitation stack.\n\nIt runs the complete end-to-end pipeline — recon → exploit → verify → report — across 100+ integrated tools and 30 specialized hunting skills. Capabilities include Playwright headless DOM XSS confirmation, cloud IAM metadata SSRF extraction, multi-account IDOR/BOLA session swapping, JWT forgery, 15k+ HackerOne disclosed-report learning (HexBrain), strict verify_finding evidence/verification gates, and unconditional scope enforcement.\n\nShips with the full Desktop GUI (beast --gui) powered by The Brain live knowledge graph, interactive guard approvals, plus TUI and headless CI automation modes.",
    why: "Taking Beast from an open-source research engine to a production commercial platform required full-chain autonomous exploitation, multi-session privilege testing, Desktop GUI + Brain orchestration, and HexBrain report memory — all now developed privately for TriOps Security's upcoming commercial release.",
    caps: ["Autonomous Recon → Exploit → Verify → Report", "Desktop GUI & The Brain Knowledge Graph", "15k+ H1 Report Learning (HexBrain)", "Playwright XSS, Cloud SSRF & IDOR Proof Gates", "TriOps Security Commercial Product"]
  }
];

const compactLayout = matchMedia("(max-width: 960px)");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* creator avatar builder (legacy / fallback) */
function avatar(p){
  if (!p) return document.createDocumentFragment();
  const a = document.createElement("a");
  a.className = "creator";
  a.href = "https://github.com/" + p.gh;
  a.rel = "noopener";
  a.target = "_blank";
  a.onclick = (e) => e.stopPropagation();
  
  const img = document.createElement("img");
  img.className = "ava";
  img.alt = p.name;
  img.loading = "lazy";
  img.src = "https://github.com/" + p.gh + ".png?size=48";
  img.onerror = () => {
    const f = document.createElement("span");
    f.className = "ava";
    f.textContent = p.name[0];
    img.replaceWith(f);
  };
  
  const n = document.createElement("span");
  n.textContent = p.name;
  a.append(img, n);
  return a;
}

/* Real-Time GitHub Synchronization Engine (Local Cache + Live Background Fetch) */
const GitHubSync = (() => {
  const CACHE_KEY = "hellhound_gh_cache_v2";
  const CACHE_TTL_MS = 25 * 60 * 1000; // 25 minutes
  let repoData = {};
  let updateListeners = [];

  function onUpdate(fn) {
    updateListeners.push(fn);
  }

  function notify() {
    updateListeners.forEach(fn => {
      try { fn(repoData); } catch(e) {}
    });
  }

  function formatRelativeTime(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";
    const now = new Date();
    const diffSec = Math.floor((now - date) / 1000);
    if (diffSec < 60) return "just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour}h ago`;
    const diffDay = Math.floor(diffHour / 24);
    if (diffDay === 1) return "yesterday";
    if (diffDay < 30) return `${diffDay}d ago`;
    const diffMonth = Math.floor(diffDay / 30);
    return `${diffMonth}mo ago`;
  }

  function getRepo(repoName) {
    return repoData[repoName] || null;
  }

  async function init() {
    let hasLoaded = false;
    // 1. Check local storage cache
    try {
      const stored = localStorage.getItem(CACHE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.repos && Object.keys(parsed.repos).length > 0) {
          repoData = parsed.repos;
          hasLoaded = true;
          notify();
          if (Date.now() - (parsed.timestamp || 0) < CACHE_TTL_MS) {
            return;
          }
        }
      }
    } catch(e) {}

    // 2. Fallback to static seed data/contributors.json (instant zero-delay, zero rate-limit cost)
    if (!hasLoaded) {
      try {
        const resp = await fetch("data/contributors.json");
        if (resp.ok) {
          const json = await resp.json();
          if (json && json.repos) {
            repoData = json.repos;
            notify();
          }
        }
      } catch(e) {}
    }

    // 3. Live GitHub sync in background
    fetchLiveFromGitHub();
  }

  async function fetchLiveFromGitHub() {
    try {
      const orgResp = await fetch("https://api.github.com/orgs/projecthellhound/repos?per_page=100", {
        headers: { Accept: "application/vnd.github.v3+json" }
      });
      if (!orgResp.ok) return; // Silent fallback on rate-limit (403) or offline
      const ghRepos = await orgResp.json();
      if (!Array.isArray(ghRepos)) return;

      const updated = { ...repoData };
      const trackedRepoNames = projects.map(p => p.repo);

      for (const r of ghRepos) {
        const name = r.name;
        if (!trackedRepoNames.includes(name)) continue;

        if (!updated[name]) {
          updated[name] = {
            name: name,
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            pushed_at: r.pushed_at || "",
            description: r.description || "",
            html_url: r.html_url || `https://github.com/projecthellhound/${name}`,
            contributors: []
          };
        } else {
          updated[name].stars = r.stargazers_count !== undefined ? r.stargazers_count : updated[name].stars;
          updated[name].forks = r.forks_count !== undefined ? r.forks_count : updated[name].forks;
          updated[name].pushed_at = r.pushed_at || updated[name].pushed_at;
        }

        try {
          const cResp = await fetch(`https://api.github.com/repos/projecthellhound/${name}/contributors`, {
            headers: { Accept: "application/vnd.github.v3+json" }
          });
          if (cResp.ok) {
            const cList = await cResp.json();
            if (Array.isArray(cList)) {
              updated[name].contributors = cList
                .filter(c => c && c.login && c.login !== "project-hellhound")
                .map(c => ({
                  login: c.login,
                  avatar_url: c.avatar_url || `https://github.com/${c.login}.png?size=48`,
                  html_url: c.html_url || `https://github.com/${c.login}`,
                  contributions: c.contributions || 1
                }));
            }
          }
        } catch(e) {}
      }

      repoData = updated;
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
          timestamp: Date.now(),
          repos: repoData
        }));
      } catch(e) {}
      notify();
    } catch(e) {
      // Quiet failover to existing data
    }
  }

  return {
    init,
    getRepo,
    onUpdate,
    formatRelativeTime,
    getAll: () => repoData
  };
})();

/* Contributor stack builder: real-time avatar cluster with direct mention links */
function renderContributorStack(repo, defaultCreatorKey) {
  const container = document.createElement("div");
  container.className = "contributor-cluster";

  const repoInfo = GitHubSync.getRepo(repo);
  let conts = (repoInfo && Array.isArray(repoInfo.contributors) && repoInfo.contributors.length > 0)
    ? repoInfo.contributors
    : null;

  // Fallback to static creator mapping if no GitHub contributors loaded yet
  if (!conts && defaultCreatorKey && people[defaultCreatorKey]) {
    const p = people[defaultCreatorKey];
    conts = [{
      login: p.name,
      avatar_url: `https://github.com/${p.gh}.png?size=48`,
      html_url: `https://github.com/${p.gh}`,
      contributions: 1
    }];
  }

  if (!conts || conts.length === 0) {
    return container;
  }

  // 1. Avatar cluster
  const avasWrap = document.createElement("div");
  avasWrap.className = "contributor-avatars";

  const displayLimit = 3;
  const visible = conts.slice(0, displayLimit);

  visible.forEach(c => {
    const link = document.createElement("a");
    link.className = "contributor-ava-link";
    link.href = c.html_url;
    link.target = "_blank";
    link.rel = "noopener";
    link.title = `@${c.login} (${c.contributions} ${c.contributions === 1 ? 'commit' : 'commits'})`;
    link.onclick = (e) => e.stopPropagation();

    const img = document.createElement("img");
    img.className = "contributor-ava-img";
    img.src = c.avatar_url;
    img.alt = c.login;
    img.loading = "lazy";
    img.onerror = () => {
      const f = document.createElement("span");
      f.className = "ava";
      f.textContent = c.login[0].toUpperCase();
      img.replaceWith(f);
    };

    link.appendChild(img);
    avasWrap.appendChild(link);
  });

  if (conts.length > displayLimit) {
    const more = document.createElement("span");
    more.className = "contributor-more-tag";
    more.textContent = `+${conts.length - displayLimit}`;
    avasWrap.appendChild(more);
  }

  container.appendChild(avasWrap);

  // 2. Mention names
  const namesWrap = document.createElement("span");
  namesWrap.className = "contributor-names-label";
  
  if (conts.length <= 2) {
    conts.forEach((c, idx) => {
      const a = document.createElement("a");
      a.href = c.html_url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = `@${c.login}`;
      a.onclick = (e) => e.stopPropagation();
      namesWrap.appendChild(a);
      if (idx < conts.length - 1) {
        namesWrap.appendChild(document.createTextNode(", "));
      }
    });
  } else {
    const firstA = document.createElement("a");
    firstA.href = conts[0].html_url;
    firstA.target = "_blank";
    firstA.rel = "noopener";
    firstA.textContent = `@${conts[0].login}`;
    firstA.onclick = (e) => e.stopPropagation();
    namesWrap.appendChild(firstA);
    const others = document.createElement("span");
    others.textContent = ` +${conts.length - 1} more`;
    namesWrap.appendChild(others);
  }

  container.appendChild(namesWrap);
  return container;
}

/* Live star badge builder */
function renderLiveStars(repo) {
  const r = GitHubSync.getRepo(repo);
  const stars = r && r.stars !== undefined ? r.stars : 0;
  const a = document.createElement("a");
  a.className = "card-live-star";
  a.href = `https://github.com/projecthellhound/${repo}`;
  a.target = "_blank";
  a.rel = "noopener";
  a.title = `${stars} Stars on GitHub`;
  a.onclick = (e) => e.stopPropagation();
  a.innerHTML = `&#9733; <span>${stars}</span>`;
  return a;
}

/* letter-by-letter hover text */
function fx(el){
  if (compactLayout.matches || el.dataset.fx) return;
  el.dataset.fx = 1;
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.textContent = "";
  text.split(" ").forEach((word, i, arr) => {
    const w = document.createElement("span");
    w.className = "w"; w.setAttribute("aria-hidden", "true");
    for (const c of word) { const ch = document.createElement("span"); ch.className = "ch"; ch.textContent = c; w.appendChild(ch); }
    el.appendChild(w);
    if (i < arr.length - 1) el.appendChild(document.createTextNode(" "));
  });
}

/* Start mobile CSS transitions before the content reaches the viewport. */
const revealOptions = compactLayout.matches
  ? { rootMargin: "96px 0px", threshold: 0 }
  : { threshold: .12 };
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    const target = e.target;
    io.unobserve(target);
    if (ANIME && !reduce && !compactLayout.matches) {
      const delay = parseInt(target.dataset.animDelay || "0", 10);
      target.style.transition = "none";
      target.classList.add("in");
      ANIME.animate(target, {
        translateY: [18, 0],
        opacity: [0, 1],
        scale: [0.985, 1],
        duration: 520,
        delay,
        ease: "outQuart",
        onComplete: () => {
          target.style.transform = "";
          target.style.opacity = "";
          target.style.transition = "";
        }
      });
    } else {
      target.classList.add("in");
    }
  }
}), revealOptions) : null;
function watch(el, delay){
  if (reduce || !io) { el.classList.add("in"); return; }
  if (ANIME && !reduce) {
    el.dataset.animDelay = String(delay || 0);
  } else {
    el.style.transitionDelay = (delay || 0) + "ms";
  }
  io.observe(el);
}

/* Audio engine disabled per user request */
const AudioHUD = { toggle:()=>{}, hover:()=>{}, click:()=>{}, tab:()=>{}, copy:()=>{}, modalOpen:()=>{}, modalClose:()=>{}, init:()=>{} };
function toggleAudioEngine() {}

/* Dossier Modal Management & Multi-Tab Install Switcher */
const dossierOverlay = document.getElementById("dossier-overlay");
const dossierModalContent = document.getElementById("dossier-modal-content");
let currentDossierRepo = null;
let currentDossierTab = "git";

function getInstallMethods(p) {
  if (p.installMethods && p.installMethods.length > 0) {
    return p.installMethods;
  }
  return [
    { key: "git", label: "git clone", cmd: `git clone https://github.com/projecthellhound/${p.repo}.git` }
  ];
}

function switchDossierTab(tabKey) {
  AudioHUD.tab();
  currentDossierTab = tabKey;
  const p = projects.find(item => item.repo === currentDossierRepo);
  if (!p) return;
  const methods = getInstallMethods(p);
  const found = methods.find(m => m.key === tabKey) || methods[0];
  const codeEl = document.getElementById("dossier-cmd-code");
  if (codeEl && found) {
    codeEl.textContent = "$ " + found.cmd;
  }
  const tabs = document.querySelectorAll(".dossier-tab-btn");
  tabs.forEach(t => t.classList.remove("active"));
  const activeBtn = document.getElementById(`tab-btn-${tabKey}`);
  if (activeBtn) activeBtn.classList.add("active");
}

function copyActiveDossierCmd() {
  const p = projects.find(item => item.repo === currentDossierRepo);
  if (!p) return;
  const methods = getInstallMethods(p);
  const found = methods.find(m => m.key === currentDossierTab) || methods[0];
  const text = found ? found.cmd : "";
  const btn = document.getElementById("dossier-copy-btn");
  if (!btn || !navigator.clipboard) return;
  AudioHUD.copy();
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.innerHTML;
    btn.classList.add("copied");
    btn.textContent = "COPIED";
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.classList.remove("copied");
    }, 2000);
  }).catch(() => {});
}

let lastMorphTrigger = null;

function morphOpenModal(modalEl, triggerEl) {
  if (!modalEl) return;
  if (!ANIME || reduce || !triggerEl) {
    modalEl.style.transform = "";
    modalEl.style.opacity = "";
    return;
  }
  const srcRect = triggerEl.getBoundingClientRect();
  modalEl.style.transform = "none";
  modalEl.style.opacity = "1";
  const dstRect = modalEl.getBoundingClientRect();
  if (!srcRect.width || !dstRect.width) return;

  const dx = (srcRect.left + srcRect.width / 2) - (dstRect.left + dstRect.width / 2);
  const dy = (srcRect.top + srcRect.height / 2) - (dstRect.top + dstRect.height / 2);
  const sx = Math.max(0.28, Math.min(0.95, srcRect.width / dstRect.width));
  const sy = Math.max(0.22, Math.min(0.95, srcRect.height / dstRect.height));
  const s = Math.max(sx, sy);

  const spring = ANIME.createSpring({ stiffness: 200, damping: 24 });
  ANIME.set(modalEl, { x: dx, y: dy, scale: s, opacity: 0.72 });
  ANIME.animate(modalEl, {
    x: [dx, 0],
    y: [dy, 0],
    scale: [s, 1],
    opacity: [0.72, 1],
    ease: spring,
    onComplete: () => {
      modalEl.style.transform = "";
      modalEl.style.opacity = "";
    }
  });
}

function closeDossier() {
  if (!dossierOverlay) return;
  const finishClose = () => {
    dossierOverlay.classList.remove("active");
    dossierOverlay.setAttribute("aria-hidden", "true");
    if (dossierModalContent) {
      dossierModalContent.style.transform = "";
      dossierModalContent.style.opacity = "";
    }
    document.body.style.overflow = "";
    lastMorphTrigger = null;
  };
  AudioHUD.modalClose();
  if (ANIME && !reduce && dossierModalContent && lastMorphTrigger && document.contains(lastMorphTrigger)) {
    const srcRect = lastMorphTrigger.getBoundingClientRect();
    const dstRect = dossierModalContent.getBoundingClientRect();
    if (srcRect.width && dstRect.width) {
      const dx = (srcRect.left + srcRect.width / 2) - (dstRect.left + dstRect.width / 2);
      const dy = (srcRect.top + srcRect.height / 2) - (dstRect.top + dstRect.height / 2);
      const s = Math.max(0.32, Math.min(0.85, Math.max(srcRect.width / dstRect.width, srcRect.height / dstRect.height)));
      ANIME.animate(dossierModalContent, {
        x: [0, dx * 0.45],
        y: [0, dy * 0.45],
        scale: [1, s],
        opacity: [1, 0],
        duration: 210,
        ease: "outCubic",
        onComplete: finishClose
      });
      return;
    }
  }
  finishClose();
}

function openDossier(repo, triggerEl = null) {
  const p = projects.find(item => item.repo === repo);
  if (!p || !dossierModalContent) return;
  if (!triggerEl && typeof window.event !== "undefined" && window.event?.currentTarget instanceof Element) {
    triggerEl = window.event.currentTarget;
  }
  if (!triggerEl) {
    triggerEl = document.querySelector(".xbow-tool-pill:hover, .infinite-menu__action") || null;
  }
  lastMorphTrigger = triggerEl;
  currentDossierRepo = repo;

  const methods = getInstallMethods(p);
  currentDossierTab = methods[0].key;
  const initialCmd = methods[0].cmd;

  const repoLive = p.isPrivate ? null : GitHubSync.getRepo(p.repo);
  const liveStars = repoLive && repoLive.stars !== undefined ? repoLive.stars : 0;
  const relTime = repoLive && repoLive.pushed_at ? GitHubSync.formatRelativeTime(repoLive.pushed_at) : "";

  // Dynamic contributors list from live sync / seed data (public repos only)
  let conts = (!p.isPrivate && repoLive && Array.isArray(repoLive.contributors) && repoLive.contributors.length > 0)
    ? repoLive.contributors
    : [];

  if (conts.length === 0 && p.creator && people[p.creator]) {
    const creatorObj = people[p.creator];
    conts = [{
      login: creatorObj.name,
      avatar_url: `https://github.com/${creatorObj.gh}.png?size=48`,
      html_url: `https://github.com/${creatorObj.gh}`,
      contributions: 1
    }];
  }

  const contributorsHtml = (!p.isPrivate && conts.length > 0) ? `
    <div class="dossier-contributors-box">
      <div class="dossier-contrib-header">
        <span class="dossier-contrib-title">Active Contributors &amp; Maintainers</span>
        <div class="dossier-contrib-meta">
          <span class="card-live-star" title="${liveStars} Stars on GitHub">&#9733; ${liveStars}</span>
          ${relTime ? `<span>Updated ${relTime}</span>` : ""}
          <a class="dossier-graph-link" href="https://github.com/projecthellhound/${p.repo}/graphs/contributors" target="_blank" rel="noopener">GitHub Graph &rarr;</a>
        </div>
      </div>
      <div class="dossier-contrib-grid">
        ${conts.map((c, cIdx) => `
          <a class="dossier-contrib-card" href="${c.html_url}" target="_blank" rel="noopener">
            <img class="dossier-contrib-ava" src="${c.avatar_url}" alt="${c.login}" onerror="this.outerHTML='<span class=\\'ava\\'>${c.login[0].toUpperCase()}</span>'">
            <div class="dossier-contrib-info">
              <span class="dossier-contrib-name">
                @${c.login}
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </span>
              <span class="dossier-contrib-role">${cIdx === 0 ? "Lead Author" : "Contributor"}</span>
              <span class="dossier-contrib-commits">${c.contributions} ${c.contributions === 1 ? 'commit' : 'commits'}</span>
            </div>
          </a>
        `).join("")}
      </div>
    </div>
  ` : "";

  const deployOrPrivateHtml = p.isPrivate ? `
    <div class="dossier-install-section">
      <span class="dossier-terminal-label">Access &amp; Release Status</span>
      <div class="dossier-terminal">
        <code style="white-space:normal;line-height:1.5;overflow-x:visible;color:#cfd4de;">${p.privateNotice || "Private / In Development — Repository &amp; binaries are restricted during active R&amp;D"}</code>
      </div>
    </div>
  ` : `
    <div class="dossier-install-section">
      <span class="dossier-terminal-label">Deployment &amp; Quickstart</span>
      <div class="dossier-tabs-bar" role="tablist">
        ${methods.map((m, idx) => `
          <button class="dossier-tab-btn ${idx === 0 ? 'active' : ''}" id="tab-btn-${m.key}" type="button" onclick="switchDossierTab('${m.key}')">
            <span>${m.label}</span>
          </button>
        `).join("")}
      </div>
      <div class="dossier-terminal">
        <code id="dossier-cmd-code">$ ${initialCmd}</code>
        <button class="dossier-copy-btn" id="dossier-copy-btn" type="button" onclick="copyActiveDossierCmd()">Copy</button>
      </div>
    </div>
  `;

  const statsHtml = p.stats ? `
    <div class="dossier-stats-grid">
      ${p.stats.map(s => `
        <div class="dossier-stat-card">
          <span class="dossier-stat-label">${s.label}</span>
          <span class="dossier-stat-val">${s.val}</span>
        </div>
      `).join("")}
    </div>
  ` : "";

  const capsHtml = p.caps ? `
    <div class="dossier-caps-wrap">
      <span class="dossier-caps-label">Key Capabilities</span>
      <div class="dossier-caps-list">
        ${p.caps.map(c => `<span class="dossier-cap-pill">${c}</span>`).join("")}
      </div>
    </div>
  ` : "";

  dossierModalContent.className = "dossier-modal dossier-modal--wide";
  dossierModalContent.innerHTML = `
    <button class="morph-close-btn" type="button" onclick="closeDossier()" aria-label="Close dialog">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <div class="morph-dialog-scroll">
      <div class="dossier-top-strip">
        <div class="morph-dialog-media">
          ${p.logo
            ? `<img class="morph-hero-img" src="${p.logo}" alt="${p.name}">`
            : `<div class="dossier-glyph">${p.glyph || p.name.slice(0, 2).toUpperCase()}</div>`}
        </div>
        <div class="morph-dialog-head">
          <span class="morph-dialog-tag">${p.cat.toUpperCase()}</span>
          <div class="dossier-title-row">
            <h3 class="dossier-title">${p.name}</h3>
            ${p.status ? `<span class="status live"><span>${p.status}</span></span>` : ""}
          </div>
          <div class="dossier-repo-path">${p.isPrivate ? (p.privatePath || "Private — In Development") : `projecthellhound/${p.repo}`}</div>
        </div>
      </div>

      <div class="dossier-bento-grid">
        <div class="dossier-bento-col">
          <div class="dossier-glass-panel">
            <span class="dossier-caps-label">Architecture &amp; Overview</span>
            <div class="dossier-desc-box">
              <p>${p.overview || p.what}</p>
            </div>
            ${p.why ? `<div class="dossier-desc-why"><strong>Why it exists:</strong> ${p.why}</div>` : ""}
          </div>

          ${capsHtml ? `<div class="dossier-glass-panel">${capsHtml}</div>` : ""}
        </div>

        <div class="dossier-bento-col">
          ${statsHtml ? `<div class="dossier-glass-panel"><span class="dossier-caps-label">Specifications</span>${statsHtml}</div>` : ""}
          <div class="dossier-glass-panel">${deployOrPrivateHtml}</div>
          ${contributorsHtml ? `<div class="dossier-glass-panel">${contributorsHtml}</div>` : ""}
        </div>
      </div>

      <div class="dossier-actions">
        <div style="display:flex;align-items:center;gap:.75rem;">
          <span style="font-family:var(--mono);font-size:.78rem;color:var(--muted)">${p.isPrivate ? "STATUS:" : "REPOSITORY:"}</span>
          <span style="font-family:var(--mono);font-size:.82rem;color:var(--ink)">${p.isPrivate ? (p.privateStatusText || "Private / Under Development") : `projecthellhound/${p.repo}`}</span>
        </div>
        <div style="display:flex;align-items:center;gap:.75rem;">
          ${p.isPrivate
            ? (p.externalUrl
                ? `<a class="dossier-gh-btn" href="${p.externalUrl}" target="_blank" rel="noopener"><span>${p.externalLabel || "TriOps Security Portal"}</span> <span>↗</span></a>`
                : `<a class="dossier-gh-btn" href="#contact" onclick="closeDossier()"><span>Inquire Private Access</span> <span>&rarr;</span></a>`)
            : `<a class="dossier-gh-btn" href="${ORG + p.repo}" target="_blank" rel="noopener"><span>View on GitHub</span> <span>↗</span></a>`
          }
          <button class="dossier-dismiss-btn" type="button" onclick="closeDossier()">Close</button>
        </div>
      </div>
    </div>
  `;

  dossierOverlay.classList.add("active");
  dossierOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  AudioHUD.modalOpen();
  if (typeof window.attachMagnets === "function") {
    window.attachMagnets("#dossier-modal-content .dossier-gh-btn", {
      padding: 100,
      magnetStrength: 2,
      exclusive: true,
      maxOffset: 16,
      scale: 1.04
    });
  }
  morphOpenModal(dossierModalContent, triggerEl);
}

const DOCTRINE_DIALOGS = {
  build: {
    tag: "RESEARCH PHILOSOPHY",
    title: "Build First, Prove in Public",
    subtitle: "Independent offensive systems built by practitioners and stress-tested openly.",
    paragraphs: [
      "An offensive theory only matters when translated into an automated, repeatable tool. Every Project Hellhound utility starts from a concrete blocker encountered in live bug bounty or enterprise assessments.",
      "We prototype rapidly, measure behavior against hardened modern targets — client-rendered SPAs, aggressive edge WAFs, and stateful APIs — and publish open code on GitHub so practitioners can inspect, extend, and verify every claim."
    ],
    specs: ["Async HTTP + Headless Chromium", "Public GitHub Iteration", "Direct Practitioner Feedback"]
  },
  verify: {
    tag: "VERIFICATION DOCTRINE",
    title: "Real-Target Verification & Sandbox Safety",
    subtitle: "Deterministic proof execution instead of heuristic alert fatigue.",
    paragraphs: [
      "Security tools that pass only in synthetic unit tests fail in production. We harden our scanners against real rate-limiters, Cloudflare bot telemetry, and complex internal corporate topologies.",
      "Every finding reported by Bounty Hunter, X5Sentry, CrossForge, CMDMap, Agent389, and Sentinel requires deterministic execution confirmation inside an isolated target sandbox or our open-source HellCorp enterprise range before reaching a researcher."
    ],
    specs: ["Playwright Execution Proof", "AST Shell Confirmation", "HellCorp Proving Ground"]
  },
  open: {
    tag: "OPEN CORE BY DEFAULT",
    title: "Composable Unix Philosophy & Zero Lock-In",
    subtitle: "Transparent offensive engineering built for standard I/O pipelines.",
    paragraphs: [
      "Proprietary security scanners hide shallow heuristics behind black-box marketing and rigid enterprise licensing. We reject closed monoliths and per-target paywalls for foundational security tooling.",
      "Every open-source Hellhound utility reads and streams clean stdin/stdout lines, composes directly with httpx, ffuf, and nuclei, and sends zero unauthorized telemetry back to third parties."
    ],
    specs: ["Stdin/Stdout Composable", "Zero Telemetry Lock-In", "Peer-Reviewed Open Core"]
  }
};

function openDoctrineDialog(key, triggerEl = null) {
  const item = DOCTRINE_DIALOGS[key];
  if (!item || !dossierModalContent || !dossierOverlay) return;
  if (!triggerEl && typeof window.event !== "undefined" && window.event?.currentTarget instanceof Element) {
    triggerEl = window.event.currentTarget;
  }
  lastMorphTrigger = triggerEl;
  currentDossierRepo = null;

  dossierModalContent.className = "dossier-modal";
  dossierModalContent.innerHTML = `
    <button class="morph-close-btn" type="button" onclick="closeDossier()" aria-label="Close dialog">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <div class="morph-dialog-scroll">
      <div class="morph-dialog-head">
        <span class="morph-dialog-tag">${item.tag}</span>
        <h3 class="dossier-title">${item.title}</h3>
        <div class="dossier-repo-path">${item.subtitle}</div>
      </div>

      <div class="dossier-glass-panel">
        <div class="dossier-desc-box">
          ${item.paragraphs.map(p => `<p>${p}</p>`).join("")}
        </div>
      </div>

      <div class="dossier-glass-panel">
        <div class="dossier-caps-wrap">
          <span class="dossier-caps-label">Core Standards</span>
          <div class="dossier-caps-list">
            ${item.specs.map(s => `<span class="dossier-cap-pill">${s}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="dossier-actions">
        <a class="dossier-gh-btn" href="#/projects" onclick="closeDossier()"><span>Explore 3D Arsenal</span> <span>&rarr;</span></a>
        <button class="dossier-dismiss-btn" type="button" onclick="closeDossier()">Close</button>
      </div>
    </div>
  `;

  dossierOverlay.classList.add("active");
  dossierOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  AudioHUD.modalOpen();
  if (typeof window.attachMagnets === "function") {
    window.attachMagnets("#dossier-modal-content .dossier-gh-btn", {
      padding: 100,
      magnetStrength: 2,
      exclusive: true,
      maxOffset: 16,
      scale: 1.04
    });
  }
  morphOpenModal(dossierModalContent, triggerEl);
}

if (dossierOverlay) {
  dossierOverlay.addEventListener("click", (e) => {
    if (e.target === dossierOverlay) closeDossier();
  });
}

/* KokonutUI ActionSearchBar (v2.0.0) Command Tree & Integration */
function buildActionSearchItems() {
  const icons = window.ActionSearchIcons || {};
  const publicChildren = projects.filter(p => !p.isPrivate).map(p => ({
    id: `tool-${p.repo}`,
    label: p.name,
    icon: icons.terminal,
    keywords: [p.repo, p.cat, p.what, p.tagline, p.lang].filter(Boolean),
    repo: p.repo
  }));
  const privateChildren = projects.filter(p => p.isPrivate).map(p => ({
    id: `priv-${p.repo}`,
    label: p.name,
    icon: icons.lock,
    keywords: [p.repo, "private", "rnd", p.cat, p.what, p.tagline].filter(Boolean),
    repo: p.repo
  }));

  return [
    {
      id: "page-public-tools",
      label: "Open-Source Tools",
      icon: icons.folder,
      group: "Arsenal",
      keywords: ["public", "tools", "scanners", "crawlers", "spider", "bounty hunter", "cmdmap"],
      placeholder: "Filter 11 open-source tools…",
      children: publicChildren
    },
    {
      id: "page-private-rnd",
      label: "Private R&D Systems",
      icon: icons.lock,
      group: "Arsenal",
      keywords: ["oryn", "ghost", "roxz", "sentinel", "reaper", "bounty hunter", "enterprise", "beast", "triops", "vapt", "private"],
      placeholder: "Filter 6 private systems…",
      children: privateChildren
    },
    {
      id: "act-copy-gh",
      label: "Copy GitHub Org URL",
      icon: icons.copy,
      group: "Actions",
      keywords: ["copy", "url", "share", "github"],
      shortcut: ["⌘", "C"],
      runAction: () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText("https://github.com/projecthellhound").then(() => {
            AudioHUD.copy();
          });
        }
      }
    },
    {
      id: "link-globe",
      label: "Explore 3D Arsenal Globe",
      icon: icons.globe,
      group: "Links",
      keywords: ["projects", "3d", "globe", "catalog"],
      href: "#/projects"
    },
    {
      id: "link-architecture",
      label: "Security Testing Architecture",
      icon: icons.shield,
      group: "Links",
      keywords: ["capabilities", "offense", "magicbento", "domains"],
      href: "#capabilities"
    },
    {
      id: "link-leadership",
      label: "About & Leadership",
      icon: icons.users,
      group: "Links",
      keywords: ["founders", "team", "sree", "abinav", "hari", "l4zz3rj0d"],
      href: "#/team"
    },
    {
      id: "link-doctrine",
      label: "Why Project Hellhound",
      icon: icons.book,
      group: "Links",
      keywords: ["doctrine", "comparison", "how we work", "triops"],
      href: "#/doctrine"
    },
    {
      id: "link-github",
      label: "GitHub Organization",
      icon: icons.link,
      group: "Links",
      keywords: ["repo", "source", "open source"],
      href: "https://github.com/projecthellhound",
      external: true
    },
    {
      id: "link-discord",
      label: "Discord Community",
      icon: icons.activity,
      group: "Links",
      keywords: ["community", "chat", "support"],
      href: "https://discord.gg/DUBDAeJVk",
      external: true
    },
    {
      id: "link-triops",
      label: "TriOps Security Portal",
      icon: icons.shield,
      group: "Links",
      keywords: ["partner", "enterprise", "asm"],
      href: "https://triopsecurity.com/",
      external: true
    }
  ];
}

const searchMount = document.getElementById("action-search-root");
window.hellhoundSearchBar = (searchMount && typeof window.createActionSearchBar === "function")
  ? window.createActionSearchBar(searchMount, {
      items: buildActionSearchItems(),
      defaultRecent: ["tool-Hellhound-Spider", "tool-bounty-hunter", "link-globe"],
      shortcut: true,
      placeholder: "Search or jump to…",
      onSelect(item) {
        AudioHUD.click();
        if (typeof item.runAction === "function") {
          return item.runAction();
        }
        if (item.repo) {
          return new Promise(resolve => {
            setTimeout(() => {
              resolve();
              setTimeout(() => openDossier(item.repo), 420);
            }, 80);
          });
        }
        if (item.href) {
          return new Promise(resolve => {
            setTimeout(() => {
              resolve();
              setTimeout(() => {
                if (item.external) {
                  window.open(item.href, "_blank", "noopener");
                } else if (item.href.startsWith("#")) {
                  if (window.location.hash === item.href) {
                    if (typeof syncRouteFromHash === "function") syncRouteFromHash();
                  } else {
                    window.location.hash = item.href;
                  }
                } else {
                  window.location.href = item.href;
                }
              }, 140);
            }, 40);
          });
        }
      }
    })
  : null;

function openCmdPalette() {
  if (window.hellhoundSearchBar) window.hellhoundSearchBar.open("pointer");
}

function closeCmdPalette() {
  if (window.hellhoundSearchBar) window.hellhoundSearchBar.close();
}

/* Global Escape key for Dossier Modal */
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDossier();
  }
});

/* Flagship & Specialized Arsenal renderer */
/* Kinetic Glyph Scramble (Matrix Decrypt - Igloo Inc inspiration) */
class GlyphScramble {
  constructor(el) {
    this.el = el;
    this.originalText = el.textContent.trim();
    this.chars = '!<>-_\\/[]{}—=+*^?#________0101';
    this.update = this.update.bind(this);
    this.frame = 0;
    this.queue = [];
    this.isScrambling = false;
  }
  start() {
    if (this.isScrambling) return;
    this.isScrambling = true;
    const text = this.originalText;
    this.queue = [];
    for (let i = 0; i < text.length; i++) {
      const from = this.el.textContent[i] || '';
      const to = text[i];
      const start = Math.floor(Math.random() * 3);
      const end = start + Math.floor(Math.random() * 5) + 3;
      this.queue.push({ from, to, start, end, char: '' });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
  }
  stop() {
    cancelAnimationFrame(this.frameRequest);
    this.el.textContent = this.originalText;
    this.isScrambling = false;
  }
  update() {
    let output = '';
    let complete = 0;
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let item = this.queue[i];
      if (this.frame >= item.end) {
        complete++;
        output += item.to;
      } else if (this.frame >= item.start) {
        if (!item.char || Math.random() < 0.35) {
          item.char = this.chars[Math.floor(Math.random() * this.chars.length)];
        }
        output += `<span style="color:var(--ember);opacity:0.85">${item.char}</span>`;
      } else {
        output += item.from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length || this.frame > 14) {
      this.stop();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

function initGlyphScramblers() {
  // Disabled: The company site uses clean, proportional letter-by-letter hover popping (fx) instead of glitch scramblers
}

/* InfiniteMenu 3D Globe Engine (Ported from React Bits InfiniteMenu JS+CSS to Vanilla WebGL2) */

function createInfiniteMenu(host, opts = {}) {
  if (!host) return null;

  const IM_VERTEX = `#version 300 es
  in vec2 aCorner;
  in vec4 aTile;
  uniform vec4 uOrientation;
  uniform mat4 uProjection;
  uniform float uCamera;
  uniform float uRadius;
  uniform float uTileRadius;
  uniform vec4 uSpin;
  uniform float uStretch;
  uniform float uShift;
  out vec2 vUv;
  out float vFront;
  out float vItem;

  vec3 rotate(vec4 q, vec3 v) {
    vec3 t = 2.0 * cross(q.xyz, v);
    return v + q.w * t + cross(q.xyz, t);
  }

  void main() {
    vec3 center = normalize(rotate(uOrientation, aTile.xyz));
    vec3 reference = abs(center.y) > 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    vec3 tangent = normalize(cross(reference, center));
    vec3 bitangent = cross(center, tangent);
    float front = max(center.z, 0.0);
    vec3 offset = (tangent * aCorner.x + bitangent * aCorner.y) * uTileRadius * mix(0.5, 1.0, front);
    vec3 motion = cross(uSpin.xyz, center);
    float sweep = length(motion);
    if (sweep > 0.0001) {
      vec3 direction = motion / sweep;
      float amount = min(0.9, uSpin.w * uStretch * 0.12) * sweep;
      offset += direction * dot(offset, direction) * amount;
    }
    vec3 world = normalize(center * uRadius + offset) * uRadius * (1.0 + 0.003 * center.z);
    gl_Position = uProjection * vec4(world.xy, world.z - uCamera, 1.0);
    gl_Position.y += uShift * gl_Position.w;
    vUv = aCorner;
    vFront = center.z;
    vItem = aTile.w;
  }`;

  const IM_FRAGMENT = `#version 300 es
  precision highp float;
  uniform sampler2D uAtlas;
  uniform float uCells;
  uniform float uInset;
  uniform float uRoundness;
  uniform float uGrayscale;
  uniform float uDim;
  uniform float uReveal;
  uniform vec3 uPlaceholder;
  uniform vec3 uTone;
  in vec2 vUv;
  in float vFront;
  in float vItem;
  out vec4 outColor;

  void main() {
    float corner = clamp(uRoundness, 0.0, 1.0);
    vec2 q = abs(vUv) - (1.0 - corner);
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
    float aa = max(fwidth(d), 0.0001);
    float mask = 1.0 - smoothstep(-aa, aa, d);
    float alpha = mask * smoothstep(0.02, 0.4, vFront) * uReveal;
    if (alpha < 0.002) discard;
    vec2 cell = vec2(mod(vItem, uCells), floor(vItem / uCells));
    vec2 local = vec2(vUv.x, -vUv.y) * 0.5 + 0.5;
    vec4 sampled = texture(uAtlas, (cell + uInset + local * (1.0 - 2.0 * uInset)) / uCells);
    vec3 color = mix(uPlaceholder, sampled.rgb, sampled.a);
    float focus = smoothstep(0.93, 0.997, vFront);
    float gray = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = mix(color, vec3(gray), uGrayscale * (1.0 - focus));
    color = mix(color, uTone, uDim * (1.0 - focus));
    outColor = vec4(color * alpha, alpha);
  }`;

  const GRID = 12;
  const RADIUS = 2;
  const FOV = (30 * Math.PI) / 180;
  const FRONT = [0, 0, 1];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const normalize = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const quatMultiply = (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]
  ];
  const quatAxisAngle = (axis, angle) => {
    const s = Math.sin(angle / 2);
    return [axis[0] * s, axis[1] * s, axis[2] * s, Math.cos(angle / 2)];
  };
  const quatNormalize = q => { const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; };
  const rotateVec = (q, v) => {
    const t = cross(q, v).map(x => x * 2);
    const u = cross(q, t);
    return [v[0] + q[3] * t[0] + u[0], v[1] + q[3] * t[1] + u[1], v[2] + q[3] * t[2] + u[2]];
  };
  const sphere = count => {
    const golden = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count;
      const ring = Math.sqrt(1 - y * y);
      return [Math.cos(golden * i) * ring, y, Math.sin(golden * i) * ring];
    });
  };
  const luminance = hex => {
    const val = (hex || "#ffffff").replace("#", "");
    const full = val.length === 3 ? val.replace(/./g, c => c + c) : val.slice(0, 6);
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return 1;
    return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  };
  const compile = (gl, type, src) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
    gl.deleteShader(sh);
    return null;
  };

  const settings = {
    count: clamp(Math.round(opts.count || 160), 6, 400),
    tileSize: clamp(opts.tileSize ?? 0.63, 0.2, 1.2),
    roundness: clamp(opts.roundness ?? 0.2, 0, 1),
    zoom: clamp(opts.zoom ?? 1.65, 0.2, 4),
    pullBack: clamp(opts.pullBack ?? 1, 0, 3),
    stretch: clamp(opts.stretch ?? 0.6, 0, 3),
    inertia: clamp(opts.inertia ?? 0.6, 0, 1),
    autoplay: Math.max(0, opts.autoplay ?? 3),
    grayscale: opts.grayscale !== false,
    dim: clamp(opts.dim ?? 0.5, 0, 1),
    intro: opts.intro !== false,
    theme: opts.theme === "light" ? "light" : "dark"
  };

  const accent = opts.accentColor || "#ffffff";
  const onAccent = luminance(accent) > 0.5 ? "#120f17" : "#ffffff";

  host.innerHTML = `
    <div class="infinite-menu" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Arsenal 3D Globe"
         style="--infinite-menu-text:#ffffff;--infinite-menu-accent:${accent};--infinite-menu-on-accent:${onAccent};--infinite-menu-shadow:0 2px 18px rgba(0,0,0,0.65);">
      <canvas class="infinite-menu__canvas"></canvas>
      <div class="infinite-menu__info" data-moving="true" data-layout="side">
        <h2 class="infinite-menu__title"></h2>
        <p class="infinite-menu__description"></p>
        <button type="button" class="infinite-menu__action" aria-label="Inspect Dossier">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  `;

  const root = host.querySelector(".infinite-menu");
  const canvas = host.querySelector(".infinite-menu__canvas");
  const infoEl = host.querySelector(".infinite-menu__info");
  const titleEl = host.querySelector(".infinite-menu__title");
  const descEl = host.querySelector(".infinite-menu__description");
  const actionBtn = host.querySelector(".infinite-menu__action");

  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, IM_VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, IM_FRAGMENT);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const uniforms = {};
  ["uOrientation","uProjection","uCamera","uRadius","uTileRadius","uSpin","uStretch","uShift","uAtlas","uCells","uInset","uRoundness","uGrayscale","uDim","uReveal","uPlaceholder","uTone"].forEach(n => {
    uniforms[n] = gl.getUniformLocation(program, n);
  });

  const corners = [];
  const indices = [];
  for (let y = 0; y <= GRID; y++) for (let x = 0; x <= GRID; x++) corners.push((x / GRID) * 2 - 1, (y / GRID) * 2 - 1);
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
    const i = y * (GRID + 1) + x;
    indices.push(i, i + 1, i + GRID + 1, i + 1, i + GRID + 2, i + GRID + 1);
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const cornerBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(corners), gl.STATIC_DRAW);
  const cornerLoc = gl.getAttribLocation(program, "aCorner");
  gl.enableVertexAttribArray(cornerLoc);
  gl.vertexAttribPointer(cornerLoc, 2, gl.FLOAT, false, 0, 0);
  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  const tileBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tileBuffer);
  const tileLoc = gl.getAttribLocation(program, "aTile");
  gl.enableVertexAttribArray(tileLoc);
  gl.vertexAttribPointer(tileLoc, 4, gl.FLOAT, false, 0, 0);
  gl.vertexAttribDivisor(tileLoc, 1);
  gl.bindVertexArray(null);

  const atlasTexture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, atlasTexture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
  gl.uniform1i(uniforms.uAtlas, 0);

  let itemsList = [];
  const atlas = { canvas: document.createElement("canvas"), cells: 1, cell: 512, request: 0, dirty: false };
  const drag = { active: false, id: -1, x: 0, y: 0, dx: 0, dy: 0, moved: 0, start: 0 };
  const state = {
    width: 1, height: 1, tiles: [], assign: [], count: 0,
    orientation: quatNormalize([0.08, -0.3, 0, 1]), axis: [0, 1, 0],
    speed: settings.intro && !reduce ? 1.65 : 0, camera: 0, target: -1, front: 0, shown: -1,
    moving: true, reveal: 0, hovered: false, focused: false, idle: 0, settle: 0, tilePx: 0,
    layout: "side", shift: 0, started: false
  };
  let raf = 0, timer = 0, last = 0, visible = true, alive = true;

  const updateOverlayInfo = (idx) => {
    const item = itemsList.length ? itemsList[idx % itemsList.length] : null;
    if (!item) return;
    titleEl.textContent = item.title || "";
    descEl.textContent = item.description || "";
    actionBtn.setAttribute("aria-label", `Inspect ${item.title || "tool"}`);
    root.setAttribute("aria-label", item.title || "Arsenal 3D Globe");
    if (opts.onActiveChange) opts.onActiveChange(item, idx % itemsList.length);
  };

  const layout = () => {
    const targetCount = window.innerWidth < 640 ? Math.min(96, settings.count) : settings.count;
    if (targetCount === state.count) return;
    state.count = targetCount;
    state.tiles = sphere(targetCount);
    const nItems = Math.max(1, itemsList.length);
    const itemKey = idx => {
      const it = itemsList[idx];
      return (it && it.image) ? it.image : `#${idx}`;
    };
    const distinctImgs = new Set(Array.from({ length: nItems }, (_, idx) => itemKey(idx))).size;
    const dots = Array.from({ length: targetCount }, (_, i) =>
      Float32Array.from({ length: targetCount }, (__, j) => dot(state.tiles[i], state.tiles[j]))
    );
    const usage = new Array(nItems).fill(0);
    state.assign = state.tiles.map(() => -1);
    for (let i = 0; i < targetCount; i++) {
      const row = dots[i];
      const minUsage = Math.min(...usage);
      let pickIdx = 0;
      let bestScore = Infinity;
      for (let k = 0; k < nItems; k++) {
        const cand = (i + k) % nItems;
        const candImg = itemKey(cand);
        let maxSameImgDot = -1;
        let maxSameItemDot = -1;
        for (let j = 0; j < i; j++) {
          const d = row[j];
          if (state.assign[j] === cand && d > maxSameItemDot) maxSameItemDot = d;
          if (itemKey(state.assign[j]) === candImg && d > maxSameImgDot) maxSameImgDot = d;
        }
        const usageOver = Math.max(0, usage[cand] - minUsage);
        const score =
          maxSameImgDot * 20 +
          maxSameItemDot * 4 +
          (usageOver > 1 ? usageOver * 12 : usageOver * 1.5);
        if (score < bestScore) {
          bestScore = score;
          pickIdx = cand;
        }
      }
      state.assign[i] = pickIdx;
      usage[pickIdx] += 1;
    }
    if (nItems > 1) {
      const thresholdDot = Math.min(0.93, 1 - (2.2 * Math.max(1, distinctImgs)) / targetCount);
      const conflictScore = (idx, cand) => {
        const row = dots[idx];
        const candImg = itemKey(cand);
        let maxImg = -1;
        let maxItem = -1;
        for (let j = 0; j < targetCount; j++) {
          if (j === idx) continue;
          const d = row[j];
          if (state.assign[j] === cand && d > maxItem) maxItem = d;
          if (itemKey(state.assign[j]) === candImg && d > maxImg) maxImg = d;
        }
        return { maxImg, score: maxImg * 10 + maxItem };
      };
      for (let pass = 0; pass < 4; pass++) {
        let changed = false;
        for (let i = 0; i < targetCount; i++) {
          const cur = state.assign[i];
          const curInfo = conflictScore(i, cur);
          if (curInfo.maxImg <= thresholdDot) continue;
          for (let j = 0; j < targetCount; j++) {
            if (j === i || state.assign[j] === cur) continue;
            const other = state.assign[j];
            if (itemKey(other) === itemKey(cur)) continue;
            const otherInfo = conflictScore(j, other);
            const before = Math.max(curInfo.score, otherInfo.score);
            const after = Math.max(conflictScore(i, other).score, conflictScore(j, cur).score);
            if (after < before - 0.05) {
              state.assign[i] = other;
              state.assign[j] = cur;
              changed = true;
              break;
            }
          }
        }
        if (!changed) break;
      }
    }
    const data = new Float32Array(targetCount * 4);
    state.tiles.forEach((tile, i) => data.set([tile[0], tile[1], tile[2], state.assign[i]], i * 4));
    gl.bindBuffer(gl.ARRAY_BUFFER, tileBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    let first = -1, firstZ = -2;
    state.tiles.forEach((tile, i) => {
      const z = rotateVec(state.orientation, tile)[2];
      if (state.assign[i] === 0 && z > firstZ) { firstZ = z; first = i; }
    });
    state.target = first;
  };

  const uploadAtlas = () => {
    atlas.dirty = false;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, atlasTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas.canvas);
    gl.generateMipmap(gl.TEXTURE_2D);
  };

  const loadItems = list => {
    itemsList = list || [];
    const req = ++atlas.request;
    const total = Math.max(1, itemsList.length);
    atlas.cells = Math.ceil(Math.sqrt(total));
    atlas.cell = clamp(Math.floor(2048 / atlas.cells), 128, 512);
    atlas.canvas.width = atlas.cells * atlas.cell;
    atlas.canvas.height = atlas.cells * atlas.cell;
    const actx = atlas.canvas.getContext("2d");
    actx?.clearRect(0, 0, atlas.canvas.width, atlas.canvas.height);
    uploadAtlas();
    state.count = 0;
    state.shown = -1;
    layout();
    let pending = itemsList.length;
    if (!pending) state.started = true;
    itemsList.forEach((item, index) => {
      const img = new Image();
      img.decoding = "async";
      const done = () => { pending -= 1; if (pending <= 0) { state.started = true; updateOverlayInfo(0); } wake(); };
      img.onload = () => {
        if (!alive || req !== atlas.request || !actx) return;
        const sz = atlas.cell;
        const x = (index % atlas.cells) * sz, y = Math.floor(index / atlas.cells) * sz;
        const pad = item?.fit === "cover" ? 1 : 0.9;
        const sc = item?.fit === "cover"
          ? Math.max(sz / img.naturalWidth, sz / img.naturalHeight)
          : Math.min(sz / img.naturalWidth, sz / img.naturalHeight) * pad;
        const w = img.naturalWidth * sc, h = img.naturalHeight * sc;
        actx.save();
        actx.beginPath();
        actx.rect(x, y, sz, sz);
        actx.clip();
        actx.fillStyle = "#0b0c10";
        actx.fillRect(x, y, sz, sz);
        actx.drawImage(img, x + (sz - w) / 2, y + (sz - h) / 2, w, h);
        actx.restore();
        atlas.dirty = true;
        done();
      };
      img.onerror = () => { if (alive && req === atlas.request) done(); };
      img.src = item?.image ?? "";
    });
  };

  const tileRadius = () => 0.5 * RADIUS * Math.sqrt((4 * Math.PI) / Math.max(1, state.count)) * settings.tileSize;
  const restDistance = () => {
    const aspect = state.width / state.height;
    const span = Math.tan(FOV / 2) * Math.min(1, aspect);
    return RADIUS + tileRadius() / (0.46 * settings.zoom * span);
  };
  const measure = () => {
    const rest = restDistance();
    const radius = (tileRadius() / ((rest - RADIUS) * Math.tan(FOV / 2))) * (state.height / 2);
    const rounded = Math.round(radius);
    if (rounded !== state.tilePx) {
      state.tilePx = rounded;
      root.style.setProperty("--infinite-menu-tile", `${rounded}px`);
    }
    const mode = state.width / 2 - radius < 120 ? "stacked" : "side";
    if (mode !== state.layout) {
      state.layout = mode;
      infoEl.dataset.layout = mode;
    }
  };
  const nearest = () => {
    let best = 0, bestZ = -2;
    for (let i = 0; i < state.tiles.length; i++) {
      const z = rotateVec(state.orientation, state.tiles[i])[2];
      if (z > bestZ) { bestZ = z; best = i; }
    }
    return best;
  };
  const neighbor = (from, direction) => {
    const origin = rotateVec(state.orientation, state.tiles[from]);
    let best = -1, bestScore = Infinity;
    for (let i = 0; i < state.tiles.length; i++) {
      if (i === from) continue;
      const c = rotateVec(state.orientation, state.tiles[i]);
      if (c[2] < 0) continue;
      const dx = c[0] - origin[0], dy = c[1] - origin[1], len = Math.hypot(dx, dy);
      if (len < 0.0001) continue;
      const align = (dx * direction[0] + dy * direction[1]) / len;
      if (align < 0.55) continue;
      const score = len * (2.2 - align);
      if (score < bestScore) { bestScore = score; best = i; }
    }
    return best;
  };
  const goTo = index => { if (index < 0) return; state.target = index; state.speed = 0; state.idle = 0; wake(); };
  const focusItemIndex = itemIndex => {
    let best = -1, bestZ = -2;
    for (let i = 0; i < state.tiles.length; i++) {
      if (state.assign[i] === itemIndex) {
        const z = rotateVec(state.orientation, state.tiles[i])[2];
        if (z > bestZ) { bestZ = z; best = i; }
      }
    }
    if (best >= 0) goTo(best);
  };
  const pick = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    const aspect = rect.width / rect.height;
    const span = Math.tan(FOV / 2);
    const x = (((clientX - rect.left) / rect.width) * 2 - 1) * aspect;
    const y = 1 - ((clientY - rect.top) / rect.height) * 2 - state.shift;
    const r = tileRadius();
    let best = -1, bestDist = Infinity;
    for (let i = 0; i < state.tiles.length; i++) {
      const c = rotateVec(state.orientation, state.tiles[i]);
      if (c[2] < 0.2) continue;
      const depth = state.camera - c[2] * RADIUS;
      const sx = (c[0] * RADIUS) / (depth * span), sy = (c[1] * RADIUS) / (depth * span);
      const reach = (r * (0.5 + 0.5 * c[2])) / (depth * span);
      const dist = Math.hypot(sx - x, sy - y);
      if (dist < reach && dist < bestDist) { bestDist = dist; best = i; }
    }
    return best;
  };
  const activate = index => {
    if (!itemsList.length) return;
    const itemIndex = (state.assign[index] ?? 0) % itemsList.length;
    const item = itemsList[itemIndex];
    if (opts.onItemClick) opts.onItemClick(item, itemIndex);
  };
  const report = () => {
    const idx = itemsList.length ? (state.assign[state.front] ?? 0) % itemsList.length : 0;
    if (!state.moving && idx !== state.shown) {
      state.shown = idx;
      updateOverlayInfo(idx);
    }
  };

  const render = () => {
    const aspect = state.width / state.height;
    const f = 1 / Math.tan(FOV / 2), near = 0.05, far = 50;
    const projection = new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(program);
    const [qx, qy, qz, qw] = state.orientation;
    gl.uniform4f(uniforms.uOrientation, qx, qy, qz, qw);
    gl.uniformMatrix4fv(uniforms.uProjection, false, projection);
    gl.uniform1f(uniforms.uCamera, state.camera);
    gl.uniform1f(uniforms.uRadius, RADIUS);
    gl.uniform1f(uniforms.uTileRadius, tileRadius());
    gl.uniform4f(uniforms.uSpin, state.axis[0], state.axis[1], state.axis[2], reduce ? 0 : state.speed);
    gl.uniform1f(uniforms.uStretch, settings.stretch);
    gl.uniform1f(uniforms.uShift, state.shift);
    gl.uniform1f(uniforms.uCells, atlas.cells);
    gl.uniform1f(uniforms.uInset, 2 / atlas.cell);
    gl.uniform1f(uniforms.uRoundness, settings.roundness);
    gl.uniform1f(uniforms.uGrayscale, settings.grayscale ? 1 : 0);
    gl.uniform1f(uniforms.uDim, settings.dim * (0.45 + 0.55 * state.settle));
    gl.uniform1f(uniforms.uReveal, state.reveal);
    gl.uniform3f(uniforms.uPlaceholder, 0.1, 0.09, 0.12);
    gl.uniform3f(uniforms.uTone, 0.04, 0.035, 0.05);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, atlasTexture);
    gl.bindVertexArray(vao);
    gl.drawElementsInstanced(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0, state.tiles.length);
    gl.bindVertexArray(null);
  };

  const frame = now => {
    raf = 0;
    if (!alive || !visible) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    layout();
    if (atlas.dirty) uploadAtlas();
    if (state.started) state.reveal = Math.min(1, state.reveal + dt / (reduce ? 0.01 : 0.7));
    const minSide = Math.min(state.width, state.height);

    if (drag.active) {
      if (drag.dx || drag.dy) {
        const len = Math.hypot(drag.dx, drag.dy);
        const angle = (len / minSide) * 2.6;
        const axis = normalize([drag.dy, drag.dx, 0]);
        state.orientation = quatNormalize(quatMultiply(quatAxisAngle(axis, angle), state.orientation));
        const blend = 1 - Math.exp(-dt * 30);
        state.axis = normalize(state.axis.map((v, i) => v + (axis[i] - v) * blend));
        state.speed += (angle / dt - state.speed) * blend;
        drag.dx = 0; drag.dy = 0;
      } else {
        state.speed *= Math.exp(-dt * 14);
      }
    } else {
      if (state.speed > 0.0005) {
        state.orientation = quatNormalize(quatMultiply(quatAxisAngle(state.axis, state.speed * dt), state.orientation));
        state.speed *= Math.exp(-dt * (6 - 5 * settings.inertia));
      } else {
        state.speed = 0;
      }
      const goal = state.target >= 0 ? state.target : nearest();
      const current = rotateVec(state.orientation, state.tiles[goal]);
      const angle = Math.acos(clamp(dot(current, FRONT), -1, 1));
      const pull = clamp(1 - state.speed / 1.4, 0, 1);
      if (angle > 0.0002 && pull > 0) {
        const axis = cross(current, FRONT);
        const step = angle * (1 - Math.exp(-dt * (state.target >= 0 ? 6 : 8))) * pull;
        if (Math.hypot(axis[0], axis[1], axis[2]) > 1e-6) {
          state.orientation = quatNormalize(quatMultiply(quatAxisAngle(normalize(axis), step), state.orientation));
        }
      } else if (state.target >= 0 && state.speed === 0) {
        state.target = -1;
      }
      state.front = goal;
    }

    const settledAngle = Math.acos(clamp(rotateVec(state.orientation, state.tiles[state.front])[2], -1, 1));
    const isMoving = drag.active || state.speed > 0.1 || settledAngle > 0.015;
    if (isMoving !== state.moving) {
      state.moving = isMoving;
      infoEl.dataset.moving = String(isMoving);
    }
    state.settle += ((isMoving ? 0 : 1) - state.settle) * (1 - Math.exp(-dt * (isMoving ? 10 : 3)));
    if (!isMoving) report();

    const rest = restDistance();
    const pullAmount = clamp(drag.active ? 1 : state.speed / 2.2, 0, 1);
    const target = rest + settings.pullBack * pullAmount * RADIUS * 1.25 + (1 - state.reveal) * RADIUS * 1.5;
    if (!state.camera) state.camera = target + RADIUS;
    state.camera += (target - state.camera) * (1 - Math.exp(-dt * 4.5));

    if (settings.autoplay > 0 && !isMoving && !state.hovered && !state.focused && !reduce) {
      state.idle += dt;
      if (state.idle >= settings.autoplay) { state.idle = 0; goTo(neighbor(state.front, [1, 0])); }
    } else {
      state.idle = 0;
    }

    measure();
    const shiftTarget = state.layout === "stacked" ? Math.min(0.3, 72 / state.height) : 0;
    state.shift += (shiftTarget - state.shift) * (1 - Math.exp(-dt * 6));
    render();

    const busy = isMoving || Math.abs(target - state.camera) > 0.001 || Math.abs(shiftTarget - state.shift) > 0.0005 || Math.abs((isMoving ? 0 : 1) - state.settle) > 0.002 || state.reveal < 1 || atlas.dirty || !state.started;
    if (busy) raf = requestAnimationFrame(frame);
    else {
      last = 0;
      if (settings.autoplay > 0 && !state.hovered && !state.focused && !reduce) {
        clearTimeout(timer);
        timer = window.setTimeout(wake, Math.max(16, (settings.autoplay - state.idle) * 1000));
      }
    }
  };

  const wake = () => { clearTimeout(timer); if (!raf && alive && visible) raf = requestAnimationFrame(frame); };

  canvas.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    canvas.setPointerCapture?.(e.pointerId);
    drag.active = true; drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY;
    drag.dx = 0; drag.dy = 0; drag.moved = 0; drag.start = performance.now();
    state.target = -1; wake();
  });
  canvas.addEventListener("pointermove", e => {
    if (!drag.active || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    drag.dx += dx; drag.dy += dy; drag.moved += Math.hypot(dx, dy);
    wake();
  });
  const onPointerUp = e => {
    if (!drag.active || e.pointerId !== drag.id) return;
    drag.active = false;
    canvas.releasePointerCapture?.(e.pointerId);
    if (e.type === "pointerup" && drag.moved < 6 && performance.now() - drag.start < 450) {
      const idx = pick(e.clientX, e.clientY);
      if (idx >= 0 && idx === state.front) activate(idx);
      else if (idx >= 0) goTo(idx);
    }
    wake();
  };
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  actionBtn.addEventListener("click", () => activate(state.front));
  root.addEventListener("keydown", e => {
    const dirs = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    if (dirs[e.key]) { e.preventDefault(); goTo(neighbor(state.target >= 0 ? state.target : state.front, dirs[e.key])); }
    else if (e.key === "Enter" && e.target === root) { e.preventDefault(); activate(state.front); }
  });
  root.addEventListener("pointerenter", () => { state.hovered = true; });
  root.addEventListener("pointerleave", () => { state.hovered = false; wake(); });
  root.addEventListener("focusin", () => { state.focused = true; });
  root.addEventListener("focusout", e => { if (!root.contains(e.relatedTarget)) { state.focused = false; wake(); } });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = Math.max(1, root.clientWidth);
    state.height = Math.max(1, root.clientHeight);
    canvas.width = Math.round(state.width * dpr);
    canvas.height = Math.round(state.height * dpr);
    render(); wake();
  };
  new ResizeObserver(resize).observe(root);
  new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting);
    if (visible) { last = 0; wake(); }
  }).observe(root);

  resize();
  if (opts.items) loadItems(opts.items);

  return { setItems: loadItems, focusItemIndex, wake };
}

/* Arsenal 3D Globe Controller */
const chipBox = document.getElementById("chips");
const globeHost = document.getElementById("infinite-menu-host");
const globeCounterEl = document.getElementById("globe-active-counter");
const globeQuickPills = document.getElementById("globe-quick-pills");
const cats = ["All", ...new Set(projects.map(p => p.cat))];
let active = "All";
let currentGlobeItems = [];
let infiniteMenuInstance = null;

function buildGlobeItems() {
  return projects
    .filter(p => active === "All" || p.cat === active)
    .map(p => ({
      repo: p.repo,
      title: p.name,
      description: p.tagline || p.what,
      image: p.logo,
      fit: p.fit || "contain"
    }));
}

function updateGlobeControls(activeIdx = 0) {
  if (globeCounterEl && currentGlobeItems.length) {
    globeCounterEl.textContent = `${activeIdx + 1} / ${currentGlobeItems.length}`;
  }
  if (globeQuickPills) {
    globeQuickPills.querySelectorAll(".globe-quick-pill").forEach((pill, i) => {
      pill.classList.toggle("active", i === activeIdx);
    });
  }
}

function renderQuickPills() {
  if (!globeQuickPills) return;
  globeQuickPills.innerHTML = "";
  currentGlobeItems.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `globe-quick-pill ${idx === 0 ? "active" : ""}`;
    btn.textContent = item.title;
    btn.onclick = () => {
      if (infiniteMenuInstance) infiniteMenuInstance.focusItemIndex(idx);
    };
    globeQuickPills.appendChild(btn);
  });
  if (typeof window.attachMagnets === "function") {
    window.attachMagnets("#globe-quick-pills .globe-quick-pill", {
      padding: 80,
      magnetStrength: 2,
      exclusive: true,
      maxOffset: 14,
      scale: 1.04
    });
  }
}

function renderGlobe() {
  currentGlobeItems = buildGlobeItems();
  renderQuickPills();
  updateGlobeControls(0);
  if (!infiniteMenuInstance && globeHost) {
    infiniteMenuInstance = createInfiniteMenu(globeHost, {
      items: currentGlobeItems,
      count: 160,
      tileSize: 0.63,
      roundness: 0.2,
      zoom: 1.65,
      pullBack: 1,
      stretch: 0.6,
      inertia: 0.48,
      autoplay: 4,
      grayscale: true,
      dim: 0.5,
      intro: true,
      showInfo: true,
      theme: "dark",
      accentColor: "#ffffff",
      onActiveChange: (_item, index) => updateGlobeControls(index),
      onItemClick: (item) => { if (item && item.repo) openDossier(item.repo); }
    });
  } else if (infiniteMenuInstance) {
    infiniteMenuInstance.setItems(currentGlobeItems);
    if (typeof infiniteMenuInstance.wake === "function") infiniteMenuInstance.wake();
  }
}

function getCategoryFromLocation() {
  const hash = window.location.hash || "";
  const hashQuery = hash.includes("?") ? hash.slice(hash.indexOf("?") + 1) : "";
  const hashCat = new URLSearchParams(hashQuery).get("cat");
  const searchCat = new URLSearchParams(window.location.search).get("cat");
  return hashCat || searchCat || "";
}

function applyProjectsCategoryFromLocation() {
  const urlCat = getCategoryFromLocation();
  const nextActive = (urlCat && cats.some(c => c.toLowerCase().includes(urlCat.toLowerCase())))
    ? cats.find(c => c.toLowerCase().includes(urlCat.toLowerCase()))
    : "All";
  if (nextActive !== active) {
    active = nextActive;
    if (chipBox) {
      chipBox.querySelectorAll(".chip").forEach(btn => {
        btn.setAttribute("aria-pressed", String(btn.textContent === active));
      });
    }
    if (infiniteMenuInstance) renderGlobe();
  }
}

if (globeHost && chipBox) {
  cats.forEach(c => {
    const b = document.createElement("button");
    b.className = "chip"; b.type = "button"; b.textContent = c;
    b.setAttribute("aria-pressed", String(c === active));
    b.onmouseenter = () => AudioHUD.hover();
    b.onclick = () => {
      active = c;
      chipBox.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      if (ANIME && !reduce) {
        ANIME.animate(b, { scale: [0.92, 1], duration: 300, ease: "outBack" });
      }
      renderGlobe();
    };
    chipBox.appendChild(b);
  });
}

// Keep project names and descriptions accessible without starting WebGL.
const directory = document.querySelector(".project-directory");
const projectSwitch = document.querySelector(".project-switch");
function renderDirectory() {
  directory.replaceChildren();
  for (const category of cats.slice(1)) {
    if (active !== "All" && active !== category) continue;
    const heading = document.createElement("h2");
    heading.textContent = category;
    directory.append(heading);
    for (const project of projects.filter(p => p.cat === category)) {
      const button = document.createElement("button");
      button.type = "button";
      const name = document.createElement("strong");
      name.textContent = project.name;
      button.append(name, project.tagline || project.what);
      button.addEventListener("click", () => openDossier(project.repo, button));
      directory.append(button);
    }
  }
}

projectSwitch.addEventListener("click", () => {
  const expanded = globeHost.closest("section").classList.toggle("show-globe");
  projectSwitch.setAttribute("aria-expanded", String(expanded));
  projectSwitch.textContent = expanded ? "View project list" : "View 3D globe";
  window.ensureGlobeMounted();
});
compactLayout.addEventListener("change", () => {
  if (activeSpaView === "projects") window.ensureGlobeMounted();
});

window.ensureGlobeMounted = function() {
  if (!globeHost) return;
  applyProjectsCategoryFromLocation();
  if (compactLayout.matches && projectSwitch.getAttribute("aria-expanded") === "false") {
    renderDirectory();
    return;
  }
  if (!infiniteMenuInstance) {
    renderGlobe();
  } else if (typeof infiniteMenuInstance.wake === "function") {
    infiniteMenuInstance.wake();
  }
};

// Reactive GitHub update listener: refresh globe tile stars & open dossier
GitHubSync.onUpdate(() => {
  if (globeHost && infiniteMenuInstance) renderGlobe();
  if (currentDossierRepo && dossierOverlay && dossierOverlay.classList.contains("active")) {
    openDossier(currentDossierRepo);
  }
});

// Initialize GitHub data sync
GitHubSync.init();

// Attach tactical audio to xbow cards
document.querySelectorAll(".xbow-card").forEach(el => el.addEventListener("mouseenter", () => AudioHUD.hover()));

/* headings: hover letters + reveal */
document.querySelectorAll("h1,h2,.kind h3,.trio h3,.brand-text,.contact-details h3,.private-title,.stage-title,.leader-lanyard-name,.portal-card h3").forEach(fx);
document.querySelectorAll(".reveal").forEach((el, i) => { if (!el.classList.contains("in") && !el.closest("#project-list")) watch(el, 0); });

/* stats count-up animation */
function animateCount(el, n, suffix = "") {
  if (reduce) { el.textContent = n + suffix; return; }
  if (ANIME) {
    const obj = { val: 0 };
    ANIME.animate(obj, {
      val: n,
      duration: 1200,
      ease: "outExpo",
      onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; }
    });
    return;
  }
  const t0 = performance.now();
  (function tick(now){
    const k = Math.min((now - t0) / 1200, 1);
    el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + suffix;
    if (k < 1) requestAnimationFrame(tick);
  })(performance.now());
}

let heroActivityStarted = false;
function startHeroActivity() {
  if (heroActivityStarted) return;
  heroActivityStarted = true;

  const publicCount = projects.filter(p => !p.isPrivate).length;
  const privateCount = projects.filter(p => p.isPrivate).length;
  const targets = { "s-projects": publicCount, "s-cats": 3, "s-private": privateCount };
  Object.entries(targets).forEach(([id, n]) => {
    const el = document.getElementById(id);
    if (el) animateCount(el, n);
  });

  const phrases = ["offensive security tools.", "autonomous exploit engines.", "reconnaissance systems.", "whatever we think of next."];
  const tEl = document.getElementById("typed");
  if (tEl) {
    if (reduce) { tEl.textContent = phrases[0]; }
    else {
      let pi = 0, ci = 0, del = false;
      (function type(){
        const full = phrases[pi];
        tEl.textContent = full.slice(0, ci);
        let d = del ? 35 : 70;
        if (!del && ci === full.length) { del = true; d = 1600; }
        else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; d = 350; }
        else ci += del ? -1 : 1;
        setTimeout(type, d);
      })();
    }
  }
}

/* Unified Background Engine: Full-Site <AsciiStream /> (Crisp Hero, Dimmed Site-Wide) */
let heroInView = true;
let lastAsciiMode = null;

function syncBackgroundEngineStates() {
  const isBooting = document.documentElement.classList.contains("booting");
  const isBootRevealing = document.documentElement.classList.contains("boot-revealing");
  const onHome = (activeSpaView || "home") === "home";
  const heroStage = document.getElementById("hero-stage");
  const bgWrap = document.getElementById("bg-ascii");
  const heroCoversScreen = onHome && heroInView && (!heroStage || window.scrollY < heroStage.offsetHeight * 0.45);

  const nextMode = (isBooting && !isBootRevealing) ? "paused" : (heroCoversScreen ? "hero" : "dimmed");
  if (nextMode === lastAsciiMode) return;
  if (bgWrap) bgWrap.classList.toggle("is-dimmed", nextMode === "dimmed");
  lastAsciiMode = nextMode;

  if (window.hellhoundAsciiStream && typeof window.hellhoundAsciiStream.update === "function") {
    if (nextMode === "paused") {
      window.hellhoundAsciiStream.update({ paused: true });
    } else if (nextMode === "hero") {
      window.hellhoundAsciiStream.update({ paused: false, intensity: 1, beam: 1, flare: 1, glyphs: 1 });
    } else {
      window.hellhoundAsciiStream.update({ paused: false, intensity: 0.72, beam: 0.62, flare: 0.55, glyphs: 0.88 });
    }
  }
}

(function initBackgroundEngines() {
  const isBootingNow = document.documentElement.classList.contains("booting");
  const heroCv = document.getElementById("hero-ascii");
  if (heroCv && typeof window.createAsciiStream === "function") {
    const monoFont = getComputedStyle(document.documentElement).getPropertyValue("--mono").trim() || '"Geist Mono", monospace';
    window.hellhoundAsciiStream = window.createAsciiStream(heroCv, {
      colors: ["#ff1c00", "#ff0800"],
      backgroundColor: "#0a0a0a",
      shape: "funnel",
      characters: "ABCEGKRSXZ0235689",
      text: "",
      scramble: 0.08,
      shuffle: 0.4,
      fontFamily: monoFont,
      fontWeight: 700,
      size: 13,
      spacing: 1.2,
      angle: 0,
      originX: 0,
      originY: 0,
      spread: 1,
      curve: 1.1,
      skew: 0.12,
      streams: 6,
      rows: 3,
      lines: 1,
      speed: 3,
      variance: 0.3,
      glyphs: 1,
      pulse: 1,
      pulseSpeed: 1,
      sheen: 1,
      beam: 1,
      flare: 1,
      glow: 1,
      grain: 0.2,
      intensity: 1,
      fade: 0.08,
      burstEvery: 6,
      intro: true,
      interactive: true,
      ignite: 1,
      burst: 1,
      seed: 0,
      paused: isBootingNow,
      quality: compactLayout.matches ? 0.8 : 1
    });
  }

  const heroStage = document.getElementById("hero-stage");
  if (heroStage && "IntersectionObserver" in window) {
    const heroIo = new IntersectionObserver(entries => {
      heroInView = entries.some(entry => entry.isIntersecting);
      syncBackgroundEngineStates();
    }, { threshold: 0.02 });
    heroIo.observe(heroStage);
  }
  window.addEventListener("scroll", syncBackgroundEngineStates, { passive: true });
})();

/* Motion-Primitives Inspired Reverse 3D Tilt (rotationFactor = 8, isReverse = true) */
function initHoloTilt() {
  if (reduce || !window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const ROTATION_FACTOR = 8;
  const selector = [
    ".xbow-pillar",
    ".xbow-domain-card",
    ".portal-card",
    ".contact-card",
    ".pd-cell",
    ".kind",
    ".about-evo-card",
    ".morph-trigger-card",
    ".mega-proof-card"
  ].join(", ");

  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      // isReverse: rotateX tilts with pointer Y, rotateY counter-rotates X (max +/- 8deg)
      const rx = (ny * 2 * ROTATION_FACTOR).toFixed(2);
      const ry = (-nx * 2 * ROTATION_FACTOR).toFixed(2);
      card.style.transition = "transform 0.12s ease-out, border-color .25s ease, background-color .25s ease";
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(2px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color .25s ease, background-color .25s ease";
      card.style.transform = "";
    });
  });
}

/* Top Navigation Dropdown Controller (Hover & Click support for all sections) */
let activeNavDropdown = null;
let navDropdownTimer = null;

function openNavMenu(id) {
  clearTimeout(navDropdownTimer);
  const panel = document.getElementById(id);
  const wrap = document.querySelector(`.nav-dropdown-wrap[data-menu="${id}"]`);
  const btn = wrap ? wrap.querySelector(".nav-dropdown-btn") : null;
  if (!panel) return;

  if (activeNavDropdown === id && panel.classList.contains("active")) {
    return;
  }

  document.querySelectorAll(".mega-menu, .nav-sub-panel").forEach(p => {
    if (p.id !== id) p.classList.remove("active");
  });
  document.querySelectorAll(".nav-dropdown-btn").forEach(b => {
    if (b !== btn) {
      b.classList.remove("active");
      b.setAttribute("aria-expanded", "false");
    }
  });

  panel.classList.add("active");
  if (btn) {
    btn.classList.add("active");
    btn.setAttribute("aria-expanded", "true");
  }
  activeNavDropdown = id;
}

function scheduleCloseNavMenus() {
  clearTimeout(navDropdownTimer);
  navDropdownTimer = setTimeout(() => {
    closeAllNavMenus();
  }, 180);
}

function closeAllNavMenus() {
  clearTimeout(navDropdownTimer);
  document.querySelectorAll(".mega-menu, .nav-sub-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-dropdown-btn").forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-expanded", "false");
  });
  activeNavDropdown = null;
}

function setupNavDropdowns() {
  const wraps = document.querySelectorAll(".nav-dropdown-wrap");

  wraps.forEach(wrap => {
    const id = wrap.dataset.menu;
    const panel = document.getElementById(id);
    const btn = wrap.querySelector(".nav-dropdown-btn");

    if (!panel) return;

    wrap.addEventListener("mouseenter", () => {
      openNavMenu(id);
    });

    wrap.addEventListener("mouseleave", () => {
      scheduleCloseNavMenus();
    });

    panel.addEventListener("mouseenter", () => {
      clearTimeout(navDropdownTimer);
    });
    panel.addEventListener("mouseleave", () => {
      scheduleCloseNavMenus();
    });

    if (btn) {
      btn.addEventListener("click", e => {
        if (window.innerWidth <= 960) {
          e.preventDefault();
          if (activeNavDropdown === id) {
            closeAllNavMenus();
          } else {
            openNavMenu(id);
          }
        } else {
          closeAllNavMenus();
        }
      });
    }
  });

  document.addEventListener("click", e => {
    const bar = document.querySelector(".header-bar");
    if (bar && !bar.contains(e.target)) {
      closeAllNavMenus();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeAllNavMenus();
    }
  });
}
function toggleMobileNav() {
  const drawer = document.getElementById("mobile-nav-drawer");
  const btn = document.getElementById("mobile-menu-toggle");
  const iconOpen = document.getElementById("mobile-menu-icon-open");
  const iconClose = document.getElementById("mobile-menu-icon-close");
  if (!drawer || !btn) return;
  const willOpen = !drawer.classList.contains("open");
  drawer.classList.toggle("open", willOpen);
  drawer.setAttribute("aria-hidden", String(!willOpen));
  btn.setAttribute("aria-expanded", String(willOpen));
  if (iconOpen && iconClose) {
    iconOpen.style.display = willOpen ? "none" : "block";
    iconClose.style.display = willOpen ? "block" : "none";
  }
  if (willOpen && ANIME && !reduce) {
    ANIME.animate("#mobile-nav-drawer .mobile-nav-group, #mobile-nav-drawer .mobile-nav-actions", {
      translateY: [-8, 0],
      opacity: [0, 1],
      duration: 280,
      delay: ANIME.stagger(36),
      ease: "outCubic",
      onComplete: (anim) => {
        if (anim && anim.targets) anim.targets.forEach(t => { t.style.transform = ""; t.style.opacity = ""; });
      }
    });
  }
}

function closeMobileNav() {
  const drawer = document.getElementById("mobile-nav-drawer");
  const btn = document.getElementById("mobile-menu-toggle");
  const iconOpen = document.getElementById("mobile-menu-icon-open");
  const iconClose = document.getElementById("mobile-menu-icon-close");
  if (!drawer || !btn) return;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  btn.setAttribute("aria-expanded", "false");
  if (iconOpen && iconClose) {
    iconOpen.style.display = "block";
    iconClose.style.display = "none";
  }
}

function toggleMobileNavGroup(btn) {
  const group = btn.closest(".mobile-nav-group");
  if (!group) return;
  const isOpen = group.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
}

document.addEventListener("click", e => {
  const header = document.querySelector("header.top");
  const drawer = document.getElementById("mobile-nav-drawer");
  if (drawer && drawer.classList.contains("open") && header && !header.contains(e.target)) {
    closeMobileNav();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 960) closeMobileNav();
});

window.addEventListener("keydown", e => {
  if (e.key === "Escape") closeMobileNav();
});

setupNavDropdowns();

/* Collapsible Accordion Controller */
function toggleAccordion(id) {
  AudioHUD.click();
  const panel = document.getElementById(id);
  if (!panel) return;
  const isExpanded = panel.classList.contains("expanded");
  panel.classList.toggle("expanded", !isExpanded);
  const btn = panel.querySelector(".accordion-header");
  if (btn) {
    btn.setAttribute("aria-expanded", String(!isExpanded));
  }
  if (!isExpanded && ANIME && !reduce) {
    const inner = panel.querySelector(".accordion-inner");
    if (inner) {
      ANIME.animate(inner, {
        translateY: [8, 0],
        opacity: [0.3, 1],
        duration: 320,
        ease: "outCubic",
        onComplete: () => { inner.style.transform = ""; inner.style.opacity = ""; }
      });
    }
  }
}

/* ==========================================================================
   OVERPASS IP-STYLE CYBERNETIC BOOT SEQUENCE (FLIP ON AUTHENTIC BRAND)
   ========================================================================== */
function resolveBootText(el, targetText, duration, onComplete) {
  const chars = '01ABCDEFGHIKLMNOPQRSTVXYZ!<>_#';
  const len = targetText.length;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const resolvedChars = Math.floor(progress * len);

    let output = '';
    for (let i = 0; i < len; i++) {
      if (targetText[i] === ' ') {
        output += ' ';
      } else if (i < resolvedChars) {
        output += targetText[i];
      } else if (i === resolvedChars) {
        output += `<span style="color:var(--ember);font-weight:700;">${chars[Math.floor(Math.random() * chars.length)]}</span>`;
      } else {
        output += `<span style="opacity:0.3;">${chars[Math.floor(Math.random() * chars.length)]}</span>`;
      }
    }
    el.innerHTML = output;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = targetText;
      if (onComplete) onComplete();
    }
  }
  requestAnimationFrame(step);
}

function initBootSequence() {
  const overlay = document.getElementById("boot-overlay");
  const brand = document.getElementById("site-brand") || document.querySelector(".header-bar .brand");
  const brandText = brand ? brand.querySelector(".brand-text") : null;
  const brandImg = brand ? brand.querySelector("img") : null;

  if (!overlay || !brand) return;

  const finishBootNow = () => {
    if (document.documentElement.classList.contains("boot-ready") && !document.documentElement.classList.contains("booting")) return;
    document.documentElement.classList.remove("booting", "boot-revealing");
    document.documentElement.classList.add("boot-ready");
    if (overlay.parentNode) overlay.remove();
    brand.classList.remove("boot-ignited", "boot-positioned");
    brand.style.transform = "";
    brand.style.transition = "";
    document.querySelectorAll(".hero h1, .hero .typed, .hero .lead, .hero .btns .btn, .hero .stats .stat").forEach(el => {
      el.style.transform = "";
      el.style.opacity = "";
    });
    if (brandText && !brandText.dataset.fx) fx(brandText);
    startHeroActivity();
    syncBackgroundEngineStates();
  };
  window.__finishBootSequence = finishBootNow;

  if (!document.documentElement.classList.contains("booting") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finishBootNow();
    return;
  }

  let started = false;
  const startBoot = () => {
    if (started) return;
    started = true;

    // Wait two frames after image decode so layout & GPU texture are completely ready
    requestAnimationFrame(() => {
      // Calculate coordinate delta to dead-center the authentic brand element in the viewport
      const brandRect = brand.getBoundingClientRect();
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const currentCenterX = brandRect.left + brandRect.width / 2;
      const currentCenterY = brandRect.top + brandRect.height / 2;
      const deltaX = centerX - currentCenterX;
      const deltaY = centerY - currentCenterY;
      const scale = window.innerWidth < 768 ? 1.25 : 1.55;

      // Immediately place authentic brand in dead center and reveal it (with logo already loaded)
      if (ANIME) {
        ANIME.set(brand, { x: deltaX, y: deltaY, scale });
      } else {
        brand.style.transform = `translateX(${deltaX}px) translateY(${deltaY}px) scale(${scale})`;
      }
      brand.classList.add("boot-positioned");

      // Step 1: Ignite radiant ember glow in center (80ms) and resolve text once character-by-character
      setTimeout(() => {
        brand.classList.add("boot-ignited");
        if (brandText) {
          resolveBootText(brandText, "Project Hellhound", 340);
        }
      }, 80);

      // Step 2: Glide cleanly into top-left header position + Anime.js hero choreography
      setTimeout(() => {
        document.documentElement.classList.add("boot-revealing");
        lastAsciiMode = null;
        syncBackgroundEngineStates();
        if (window.hellhoundAsciiStream && typeof window.hellhoundAsciiStream.update === "function") {
          window.hellhoundAsciiStream.update({ paused: false, resetIntro: true });
        }
        startHeroActivity();

        const heroTargets = document.querySelectorAll(".hero h1, .hero .typed, .hero .lead, .hero .btns .btn, .hero .stats .stat");
        if (ANIME) {
          const finishBoot = () => finishBootNow();
          const tl = ANIME.createTimeline({ onComplete: finishBoot });
          setTimeout(finishBoot, 1050);
          tl.add(brand, {
            x: [deltaX, 0],
            y: [deltaY, 0],
            scale: [scale, 1],
            duration: 820,
            ease: ANIME.cubicBezier(0.16, 1, 0.3, 1)
          });
          tl.add(overlay, {
            opacity: [1, 0],
            duration: 460,
            ease: "outQuad"
          }, 80);
          if (heroTargets.length) {
            tl.add(heroTargets, {
              translateY: [18, 0],
              opacity: [0, 1],
              duration: 520,
              delay: ANIME.stagger(50),
              ease: "outCubic"
            }, 220);
          }
        } else {
          brand.style.transition = "transform 0.82s cubic-bezier(0.16, 1, 0.3, 1)";
          brand.style.transform = "translate3d(0, 0, 0) scale(1)";
          setTimeout(() => {
            finishBootNow();
          }, 880);
        }
      }, 680);
    });
  };

  if (!brandImg) {
    startBoot();
    return;
  }

  const safetyTimer = setTimeout(startBoot, 1600);
  const whenDecoded = () => {
    const finalize = () => { clearTimeout(safetyTimer); startBoot(); };
    if (typeof brandImg.decode === "function") {
      brandImg.decode().then(finalize, finalize);
    } else {
      finalize();
    }
  };

  if (brandImg.complete && brandImg.naturalWidth > 0) {
    whenDecoded();
  } else {
    brandImg.addEventListener("load", whenDecoded, { once: true });
    brandImg.addEventListener("error", () => { clearTimeout(safetyTimer); startBoot(); }, { once: true });
  }
}

/* Single-File Hash SPA Router */
let activeSpaView = null;

function resolveSpaRoute(rawHash) {
  const hash = (rawHash || window.location.hash || "").trim();
  const routePath = hash.split("?")[0];

  if (routePath.startsWith("#dossier-")) {
    return { view: activeSpaView || "home", scrollId: null, dossierRepo: routePath.slice("#dossier-".length), keepScroll: true };
  }
  if (routePath === "#/projects") {
    return { view: "projects", scrollId: null, title: "Projects & 3D Arsenal — Project Hellhound" };
  }
  if (routePath === "#/about") {
    return { view: "about", scrollId: "about", title: "About & Leadership — Project Hellhound" };
  }
  if (routePath === "#/team" || routePath === "#team") {
    return { view: "about", scrollId: "team", title: "Leadership — Project Hellhound" };
  }
  if (routePath === "#/doctrine" || routePath === "#doctrine") {
    return { view: "about", scrollId: "doctrine", title: "Doctrine — Project Hellhound" };
  }
  if (routePath === "#/why" || routePath === "#why") {
    return { view: "about", scrollId: "why", title: "How We Work — Project Hellhound" };
  }
  if (routePath === "#/triops" || routePath === "#triops") {
    return { view: "about", scrollId: "triops", title: "Project Hellhound × TriOps Security" };
  }
  if (routePath === "#capabilities" || routePath === "#domains" || routePath === "#contact") {
    return { view: "home", scrollId: routePath.slice(1), title: "Project Hellhound — Autonomous Offensive Security" };
  }
  return { view: "home", scrollId: null, title: "Project Hellhound — Autonomous Offensive Security" };
}

function updateSpaNavHighlight(route) {
  const navTriggers = document.querySelectorAll("header .nav-dropdown-btn");
  navTriggers.forEach(el => el.classList.remove("current"));

  if (route.view === "projects") {
    const pBtn = document.querySelector('header .nav-dropdown-wrap[data-menu="mega-menu-arsenal"] > .nav-dropdown-btn');
    if (pBtn) pBtn.classList.add("current");
  } else if (route.view === "about") {
    const aBtn = document.querySelector('header .nav-dropdown-wrap[data-menu="mega-menu-about"] > .nav-dropdown-btn');
    if (aBtn) aBtn.classList.add("current");
  } else if (route.scrollId === "capabilities" || route.scrollId === "domains") {
    const archBtn = document.querySelector('header .nav-dropdown-wrap[data-menu="mega-menu-pipeline"] > .nav-dropdown-btn');
    if (archBtn) archBtn.classList.add("current");
  } else if (route.scrollId === "contact") {
    const cBtn = document.querySelector('header a.nav-dropdown-btn[href="#contact"]');
    if (cBtn) cBtn.classList.add("current");
  }
}

function scrollSectionIntoView(id, instant = false) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerOffset = window.innerWidth <= 960 ? 72 : 84;
  const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
  window.scrollTo({ top: targetTop, behavior: instant || reduce ? "instant" : "smooth" });
}

function syncRouteFromHash(isInitial = false) {
  const route = resolveSpaRoute();
  const views = document.querySelectorAll(".spa-view");
  if (!views.length) return;

  const prevView = activeSpaView;
  const viewChanged = prevView !== route.view;
  activeSpaView = route.view;

  if ((route.view !== "home" || route.scrollId) && typeof window.__finishBootSequence === "function") {
    window.__finishBootSequence();
  }

  views.forEach(v => {
    const match = v.dataset.route === route.view;
    v.hidden = !match;
  });

  if (route.title) document.title = route.title;
  updateSpaNavHighlight(route);
  closeAllNavMenus();
  closeMobileNav();

  syncBackgroundEngineStates();

  const targetViewEl = document.querySelector(`.spa-view[data-route="${route.view}"]`);
  if (targetViewEl) {
    if (route.scrollId) {
      const targetSection = document.getElementById(route.scrollId);
      if (targetSection) {
        if (targetSection.classList.contains("reveal")) {
          if (io) io.unobserve(targetSection);
          targetSection.classList.add("in");
        }
        targetSection.querySelectorAll(".reveal").forEach(el => {
          if (io) io.unobserve(el);
          el.classList.add("in");
          el.style.opacity = "";
        });
      }
    }
    targetViewEl.querySelectorAll(".reveal:not(.in)").forEach(el => {
      if (route.view !== "home" || !isInitial) {
        if (io) io.unobserve(el);
        el.classList.add("in");
      } else {
        watch(el, 0);
      }
    });
    if (viewChanged && !isInitial && !route.scrollId && ANIME && !reduce) {
      ANIME.animate(targetViewEl, {
        opacity: [0.35, 1],
        duration: 240,
        ease: "outCubic",
        onComplete: () => { targetViewEl.style.opacity = ""; }
      });
    } else {
      targetViewEl.style.opacity = "";
    }
  }

  if (route.view === "projects") {
    requestAnimationFrame(() => {
      if (typeof window.ensureGlobeMounted === "function") window.ensureGlobeMounted();
    });
  } else if (route.view === "about") {
    requestAnimationFrame(() => {
      if (typeof window.mountLeadershipLanyards === "function") window.mountLeadershipLanyards();
    });
  }

  if (route.dossierRepo) {
    setTimeout(() => openDossier(route.dossierRepo), isInitial ? 120 : 20);
    return;
  }

  if (!route.keepScroll) {
    const instantScroll = isInitial || viewChanged;
    if (route.scrollId) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => scrollSectionIntoView(route.scrollId, instantScroll));
      });
      if (isInitial) {
        window.addEventListener("load", () => {
          const cur = resolveSpaRoute();
          if (cur.scrollId) scrollSectionIntoView(cur.scrollId, true);
        }, { once: true });
      }
    } else if (viewChanged || !isInitial) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
}

function initSpaRouter() {
  if (!document.querySelector(".spa-view")) return;
  window.addEventListener("hashchange", () => syncRouteFromHash(false));
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href) return;
    closeAllNavMenus();
    closeMobileNav();
    if (window.location.hash === href || (href === "#/" && (!window.location.hash || window.location.hash === "#/"))) {
      e.preventDefault();
      syncRouteFromHash(false);
    }
  });
  syncRouteFromHash(true);
}

const yrEl = document.getElementById("yr");
if (yrEl) yrEl.textContent = new Date().getFullYear();
AudioHUD.init();
initGlyphScramblers();
initHoloTilt();
initBootSequence();
initSpaRouter();
