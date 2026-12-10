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
    name: "Bounty Hunter",
    glyph: "BH",
    logo: "assets/tools/bounty-hunter.png",
    fit: "contain",
    cat: "Offensive security",
    creator: "l4zz3rj0d",
    status: "Active development",
    tagline: "Autonomous bug bounty engine chaining multi-step reconnaissance, exploit generation, and reporting.",
    quickCmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/bounty-hunter/main/install.sh | bash",
    installMethods: [
      { key: "curl", label: "cURL One-Liner", cmd: "curl -fsSL https://raw.githubusercontent.com/projecthellhound/bounty-hunter/main/install.sh | bash" },
      { key: "git", label: "git clone", cmd: "git clone https://github.com/projecthellhound/bounty-hunter.git && cd bounty-hunter && ./install.sh" }
    ],
    stats: [
      { label: "Agent Codename", val: "Beast" },
      { label: "Training Base", val: "15k+ Disclosed H1 Reports" },
      { label: "Verification", val: "Real Exploit Proof" }
    ],
    overview: "Bounty Hunter is an autonomous offensive penetration testing engine that bridges the gap between passive scanning and active exploit validation. Instead of drowning researchers in unverified alerts, the agent formulates an attack strategy, invokes appropriate tools, and autonomously chains findings.\n\nIt proves XSS via headless browser alert triggers, SSRF through cloud IAM metadata verification, and IDOR through multi-account privilege testing. Features a persistent per-target blackboard architecture (~/.beast/targets/) and automated markdown report generation.",
    why: "Repetitive recon and manual validation waste hours during bug bounty hunts. Bounty Hunter automates the end-to-end offensive workflow, validating bugs before human submission.",
    caps: ["Autonomous Attack Chaining", "Real Exploit Proofs", "15k+ Disclosed H1 Training", "Persistent Case Blackboard", "Headless Browser Validation"]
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
  }
];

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
  if (el.dataset.fx) return; el.dataset.fx = 1;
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

/* scroll reveal (powered by Anime.js when available) */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    const target = e.target;
    io.unobserve(target);
    if (ANIME && !reduce) {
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
}), { threshold: .12 }) : null;
function watch(el, delay){
  if (!io) { el.classList.add("in"); return; }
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
    triggerEl = document.querySelector(".infinite-slider-item:hover, .xbow-tool-pill:hover, .infinite-menu__action") || null;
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
      <div class="dossier-terminal" style="justify-content:space-between;">
        <code>Private / In Development — Repository &amp; binaries are restricted during active R&amp;D</code>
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

  dossierModalContent.innerHTML = `
    <button class="morph-close-btn" type="button" onclick="closeDossier()" aria-label="Close dialog">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <div class="morph-dialog-scroll">
      <div class="morph-dialog-media">
        ${p.logo
          ? `<img class="morph-hero-img" src="${p.logo}" alt="${p.name}">`
          : `<div class="dossier-glyph">${p.glyph || p.name.slice(0, 2).toUpperCase()}</div>`}
      </div>

      <div class="morph-dialog-head">
        <span class="morph-dialog-tag">${p.cat.toUpperCase()} DOSSIER</span>
        <div class="dossier-title-row">
          <h3 class="dossier-title">${p.name}</h3>
          ${p.status ? `<span class="status live"><span>${p.status}</span></span>` : ""}
        </div>
        <div class="dossier-repo-path">${p.isPrivate ? "Private — In Development" : `projecthellhound/${p.repo}`}</div>
      </div>

      <div class="dossier-desc-box">
        <p>${p.overview || p.what}</p>
        ${p.why ? `<div class="dossier-desc-why"><strong>Why it exists:</strong> ${p.why}</div>` : ""}
      </div>

      ${statsHtml}

      ${deployOrPrivateHtml}

      ${capsHtml}

      ${contributorsHtml}

      <div class="dossier-actions">
        <div style="display:flex;align-items:center;gap:.75rem;">
          <span style="font-family:var(--mono);font-size:.78rem;color:var(--muted)">${p.isPrivate ? "STATUS:" : "REPOSITORY:"}</span>
          <span style="font-family:var(--mono);font-size:.82rem;color:var(--ink)">${p.isPrivate ? "Private / Under Development" : `projecthellhound/${p.repo}`}</span>
        </div>
        <div style="display:flex;align-items:center;gap:.75rem;">
          ${p.isPrivate
            ? `<a class="dossier-gh-btn" href="index.html#contact"><span>Inquire Private Access</span> <span>&rarr;</span></a>`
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

      <div class="dossier-desc-box">
        ${item.paragraphs.map(p => `<p>${p}</p>`).join("")}
      </div>

      <div class="dossier-caps-wrap">
        <span class="dossier-caps-label">Core Standards</span>
        <div class="dossier-caps-list">
          ${item.specs.map(s => `<span class="dossier-cap-pill">${s}</span>`).join("")}
        </div>
      </div>

      <div class="dossier-actions">
        <a class="dossier-gh-btn" href="projects.html"><span>Explore 3D Arsenal</span> <span>&rarr;</span></a>
        <button class="dossier-dismiss-btn" type="button" onclick="closeDossier()">Close</button>
      </div>
    </div>
  `;

  dossierOverlay.classList.add("active");
  dossierOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  AudioHUD.modalOpen();
  morphOpenModal(dossierModalContent, triggerEl);
}

if (dossierOverlay) {
  dossierOverlay.addEventListener("click", (e) => {
    if (e.target === dossierOverlay) closeDossier();
  });
}

/* Command Palette (Cmd+K) Engine */
let cmdOverlay = null;
let cmdInput = null;
let cmdResults = null;
let cmdSelectedIndex = 0;
let cmdFilteredList = [];

function getCmdItems() {
  const items = [];

  // Arsenal tools
  projects.forEach(p => {
    items.push({
      type: "TOOL",
      glyph: p.glyph || "PH",
      title: p.name,
      desc: p.isPrivate ? "Private / In Development" : (p.tagline || p.what),
      badge: p.isPrivate ? "Private" : p.cat,
      action: () => { closeCmdPalette(); openDossier(p.repo); }
    });
  });

  // Architecture sections
  const stages = [
    { code: "ARCH", title: "Deterministic Exploit Verification", desc: "Real browser DOM, shell AST, cloud SSRF & LDAP proof gates", id: "capabilities" },
    { code: "DOM", title: "Core Engineering Domains", desc: "Web SPA crawling, exploit chaining, protocol fuzzing & labs", id: "domains" }
  ];
  stages.forEach(st => {
    items.push({
      type: "ARCHITECTURE",
      glyph: st.code,
      title: st.title,
      desc: st.desc,
      badge: "Overview",
      action: () => {
        closeCmdPalette();
        const el = document.getElementById(st.id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.location.href = `index.html#${st.id}`;
      }
    });
  });

  // Navigation sections
  items.push(
    {
      type: "SECTION",
      glyph: "DOC",
      title: "Architectural Doctrine",
      desc: "Why Project Hellhound vs Monolithic Enterprise Scanners",
      badge: "Matrix",
      action: () => {
        closeCmdPalette();
        const el = document.getElementById("doctrine");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.location.href = "about.html#doctrine";
      }
    },
    {
      type: "SECTION",
      glyph: "ARS",
      title: "Arsenal & Projects",
      desc: "Interactive 3D globe of open-source offensive tooling",
      badge: "Arsenal",
      action: () => {
        closeCmdPalette();
        const el = document.getElementById("projects");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.location.href = "projects.html";
      }
    },
    {
      type: "SECTION",
      glyph: "PRV",
      title: "Private R&D (Oryn, Ghost, Roxz, Sentinel)",
      desc: "Autonomous engineering, ASM, geospatial OSINT, and Cloud SSRF",
      badge: "Research",
      action: () => {
        closeCmdPalette();
        window.location.href = "projects.html?cat=Private";
      }
    },
    {
      type: "SECTION",
      glyph: "TEAM",
      title: "Leadership & Research Team",
      desc: "l4zz3rj0d, Abinav3ac, L33TxGH05T",
      badge: "Team",
      action: () => {
        closeCmdPalette();
        const el = document.getElementById("team");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        else window.location.href = "about.html#team";
      }
    }
  );

  // Quick actions
  items.push(
    {
      type: "ACTION",
      glyph: "SPD",
      title: "Inspect Flagship: Hellhound Spider",
      desc: "Dual-engine async HTTP & Chromium DOM reconnaissance crawler",
      badge: "Flagship",
      action: () => {
        closeCmdPalette();
        openDossier("Hellhound-Spider");
      }
    },
    {
      type: "ACTION",
      glyph: "BTY",
      title: "Inspect Flagship: Bounty Hunter",
      desc: "Autonomous offensive execution engine for vulnerability triage & exploit verification",
      badge: "Flagship",
      action: () => {
        closeCmdPalette();
        openDossier("bounty-hunter");
      }
    },
    {
      type: "ACTION",
      glyph: "URL",
      title: "Copy GitHub Org URL",
      desc: "https://github.com/projecthellhound",
      badge: "Copy",
      action: () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText("https://github.com/projecthellhound");
          AudioHUD.copy();
        }
        closeCmdPalette();
      }
    }
  );

  return items;
}

function openCmdPalette() {
  cmdOverlay = document.getElementById("cmd-palette-overlay");
  cmdInput = document.getElementById("cmd-input");
  cmdResults = document.getElementById("cmd-results");
  if (!cmdOverlay || !cmdInput || !cmdResults) return;

  cmdOverlay.classList.add("active");
  cmdOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  cmdInput.value = "";
  cmdSelectedIndex = 0;
  filterCmdPalette();
  setTimeout(() => cmdInput.focus(), 60);
  AudioHUD.modalOpen();
}

function closeCmdPalette() {
  if (!cmdOverlay) cmdOverlay = document.getElementById("cmd-palette-overlay");
  if (!cmdOverlay) return;
  cmdOverlay.classList.remove("active");
  cmdOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  AudioHUD.modalClose();
}

function handleCmdOverlayClick(e) {
  if (e.target === cmdOverlay) closeCmdPalette();
}

function filterCmdPalette() {
  if (!cmdResults || !cmdInput) return;
  const q = cmdInput.value.trim().toLowerCase();
  const allItems = getCmdItems();

  cmdFilteredList = allItems.filter(item => {
    if (!q) return true;
    return item.title.toLowerCase().includes(q) ||
           item.desc.toLowerCase().includes(q) ||
           item.type.toLowerCase().includes(q) ||
           (item.badge && item.badge.toLowerCase().includes(q));
  });

  if (cmdSelectedIndex >= cmdFilteredList.length) {
    cmdSelectedIndex = 0;
  }

  if (cmdFilteredList.length === 0) {
    cmdResults.innerHTML = `
      <div style="padding:2.5rem 1rem;text-align:center;color:var(--muted);font-family:var(--mono);font-size:.85rem;">
        No tools or actions matching "${cmdInput.value.replace(/</g, "&lt;")}"
      </div>
    `;
    return;
  }

  let html = "";
  let lastType = "";
  cmdFilteredList.forEach((item, idx) => {
    if (item.type !== lastType) {
      lastType = item.type;
      html += `<span class="cmd-group-label">${lastType}</span>`;
    }
    const isSel = idx === cmdSelectedIndex;
    html += `
      <div class="cmd-item ${isSel ? "selected" : ""}" data-idx="${idx}" onclick="execCmdIndex(${idx})">
        <div class="cmd-item-left">
          <div class="cmd-item-glyph">${item.glyph}</div>
          <div class="cmd-item-text">
            <span class="cmd-item-title">${item.title}</span>
            <span class="cmd-item-desc">${item.desc}</span>
          </div>
        </div>
        <span class="cmd-item-badge">${item.badge}</span>
      </div>
    `;
  });
  cmdResults.innerHTML = html;
}

function execCmdIndex(idx) {
  if (cmdFilteredList[idx] && cmdFilteredList[idx].action) {
    AudioHUD.click();
    cmdFilteredList[idx].action();
  }
}

function handleCmdKeyDown(e) {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (cmdFilteredList.length > 0) {
      cmdSelectedIndex = (cmdSelectedIndex + 1) % cmdFilteredList.length;
      filterCmdPalette();
      scrollSelectedCmdIntoView();
      AudioHUD.click();
    }
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (cmdFilteredList.length > 0) {
      cmdSelectedIndex = (cmdSelectedIndex - 1 + cmdFilteredList.length) % cmdFilteredList.length;
      filterCmdPalette();
      scrollSelectedCmdIntoView();
      AudioHUD.click();
    }
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (cmdFilteredList[cmdSelectedIndex]) {
      execCmdIndex(cmdSelectedIndex);
    }
  } else if (e.key === "Escape") {
    e.preventDefault();
    closeCmdPalette();
  }
}

function scrollSelectedCmdIntoView() {
  const sel = cmdResults.querySelector(".cmd-item.selected");
  if (sel) sel.scrollIntoView({ block: "nearest" });
}

/* Global Keydown Navigation */
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDossier();
    closeCmdPalette();
  }
  // Cmd+K or Ctrl+K
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    const overlay = document.getElementById("cmd-palette-overlay");
    if (overlay && overlay.classList.contains("active")) {
      closeCmdPalette();
    } else {
      openCmdPalette();
    }
  }
  // Slash shortcut to open palette
  if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    e.preventDefault();
    openCmdPalette();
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
    const usage = new Array(nItems).fill(0);
    state.assign = state.tiles.map(() => -1);
    state.tiles.forEach((tile, i) => {
      const near = state.tiles.map((other, j) => [j === i ? -2 : dot(tile, other), j]).sort((a, b) => b[0] - a[0]).slice(0, 6).map(([, j]) => state.assign[j]);
      let pickIdx = -1;
      for (let k = 0; k < nItems; k++) {
        const cand = (i + k) % nItems;
        if (near.includes(cand)) continue;
        if (pickIdx < 0 || usage[cand] < usage[pickIdx]) pickIdx = cand;
      }
      if (pickIdx < 0) pickIdx = i % nItems;
      state.assign[i] = pickIdx;
      usage[pickIdx] += 1;
    });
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
    if (drag.moved < 6 && performance.now() - drag.start < 450) {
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
  }
}

const urlCat = new URLSearchParams(window.location.search).get("cat");
if (urlCat && cats.some(c => c.toLowerCase().includes(urlCat.toLowerCase()))) {
  active = cats.find(c => c.toLowerCase().includes(urlCat.toLowerCase()));
}
if (globeHost) {
  if (chipBox) {
    cats.forEach(c => {
      const b = document.createElement("button");
      b.className = "chip"; b.type = "button"; b.textContent = c;
      b.setAttribute("aria-pressed", c === active);
      b.onmouseenter = () => AudioHUD.hover();
      b.onclick = () => {
        active = c;
        chipBox.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
        if (ANIME && !reduce) {
          ANIME.animate(b, { scale: [0.92, 1], duration: 300, ease: "outBack" });
        }
        renderGlobe();
      };
      chipBox.appendChild(b);
    });
  }
  renderGlobe();
}

// Reactive GitHub update listener: refresh globe tile stars & open dossier
GitHubSync.onUpdate(() => {
  if (globeHost) renderGlobe();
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

const publicCount = projects.filter(p => !p.isPrivate).length;
const privateCount = projects.filter(p => p.isPrivate).length;
const targets = { "s-projects": publicCount, "s-cats": 3, "s-private": privateCount };
Object.entries(targets).forEach(([id, n]) => {
  const el = document.getElementById(id);
  if (el) animateCount(el, n);
});

/* typewriter */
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

/* ASCII Stream Ribbon Background Engine (GPU WebGL2 fragment shader — 1 draw call per frame, 60fps+) */
(function initAsciiStreamBG() {
  const cv = document.getElementById("bg");
  if (!cv) return;
  const chars = "ABCEGKRSXZ0235689";
  const MONO_FONT = getComputedStyle(document.documentElement).getPropertyValue("--mono").trim() || '"Geist Mono", monospace';
  const gl = cv.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "high-performance" });

  // Fallback static ambient gradient if WebGL2 is unavailable
  if (!gl) {
    const cx = cv.getContext("2d");
    function drawFallback() {
      const W = window.innerWidth, H = window.innerHeight;
      cv.width = W; cv.height = H;
      if (!cx) return;
      const g = cx.createRadialGradient(W * 0.5, H * 0.48, 0, W * 0.5, H * 0.48, Math.max(W, H) * 0.55);
      g.addColorStop(0, "rgba(255, 40, 12, 0.16)");
      g.addColorStop(0.5, "rgba(255, 16, 0, 0.04)");
      g.addColorStop(1, "rgba(7, 8, 10, 0)");
      cx.fillStyle = g;
      cx.fillRect(0, 0, W, H);
    }
    drawFallback();
    addEventListener("resize", drawFallback);
    return;
  }

  // Build crisp 17-glyph texture atlas (544x32)
  const CELL = 32;
  const atlasCanvas = document.createElement("canvas");
  atlasCanvas.width = chars.length * CELL;
  atlasCanvas.height = CELL;
  const ox = atlasCanvas.getContext("2d");
  ox.font = `700 22px ${MONO_FONT}`;
  ox.textAlign = "center";
  ox.textBaseline = "middle";
  ox.fillStyle = "#ffffff";
  for (let i = 0; i < chars.length; i++) {
    ox.fillText(chars[i], i * CELL + CELL * 0.5, CELL * 0.52);
  }

  const atlasTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, atlasTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const vsSrc = `#version 300 es
    in vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSrc = `#version 300 es
    precision highp float;
    uniform vec2 u_res;
    uniform float u_dpr;
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_burst;
    uniform sampler2D u_atlas;
    out vec4 outColor;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 px = gl_FragCoord.xy / u_dpr;
      vec2 res = u_res / u_dpr;
      float u = px.x / res.x;
      float xNorm = u * 2.0 - 1.0;
      float centerY = res.y * 0.52;
      float isMobile = step(res.x, 640.0);
      float glyphPxBase = mix(13.0, 11.0, isMobile);

      // Smooth intro & periodic 6s burst wave (burstEvery = 6)
      float intro = smoothstep(0.0, 1.35, u_time);
      float bell = pow(max(0.0, cos(u_time * (6.2831853 / 6.0))), 12.0);
      float burst = clamp(bell * 0.4 + u_burst, 0.0, 1.0);

      // Clean #0a0a0a base with right-biased beam flare (colors: #ff1c00 -> #ff0800)
      vec3 cInner = vec3(1.0, 0.11, 0.0);
      vec3 cOuter = vec3(1.0, 0.031, 0.0);
      vec3 col = vec3(0.0);

      // 7 streams: 6 curved funnel streams (streams=6) + 1 central horizontal beam (beam=1)
      float norms[7] = float[7](-1.0, -0.62, -0.29, 0.0, 0.29, 0.62, 1.0);
      float basePinch = pow(0.018, 1.08);
      float flareCurve = pow(xNorm * xNorm + 0.018, 1.08) - basePinch;
      float dFlare = 1.08 * pow(xNorm * xNorm + 0.018, 0.08) * 2.0 * xNorm;
      float curveAmt = 1.1;
      float skewAmt = 0.12;
      float pinch = 0.01 + flareCurve * curveAmt;

      for (int i = 0; i < 7; i++) {
        float norm = norms[i];
        bool isCenter = (i == 3);
        float rowVariance = 1.0 + (hash21(vec2(float(i), 7.0)) - 0.5) * 0.3;
        float spd = isCenter ? 1.05 : (0.72 + (1.0 - abs(norm)) * 0.32) * rowVariance;

        // skew = 0.12 bows one side more than the other
        float skewFactor = 1.0 + sign(norm) * skewAmt;
        float yStream = isCenter
          ? centerY
          : centerY + norm * (res.y * 0.55) * pinch * skewFactor;

        float slope = isCenter
          ? 0.0
          : (norm * (res.y * 0.55) * curveAmt * skewFactor * dFlare) * (2.0 / res.x);

        float invLen = inversesqrt(1.0 + slope * slope);
        float perp = (px.y - yStream) * invLen;
        float absPerp = abs(perp);

        float maxBand = isCenter ? 54.0 : 40.0;
        if (absPerp > maxBand) continue;

        float pulsePos = fract(u_time * 0.16 * spd + float(i) * 0.19) * 1.45 - 0.22;
        float pulseFlare = exp(-pow((u - pulsePos) / 0.14, 2.0));
        float centerHeat = exp(-pow(xNorm / 0.36, 2.0));
        // Warm flare where beam exits right frame (flare = 1)
        float rightFlare = isCenter ? exp(-pow((1.0 - u) / 0.22, 2.0)) : 0.0;
        float beamBoost = isCenter ? (0.48 + centerHeat * 0.52 + rightFlare * 1.15) : (0.36 + centerHeat * 0.35);

        // Cursor proximity ignition (ignite = 1)
        float igniteBoost = 0.0;
        if (u_mouse.x > 0.0) {
          vec2 mPos = vec2(u_mouse.x, res.y - u_mouse.y);
          float mDist = length(px - mPos);
          igniteBoost = exp(-(mDist * mDist) / (2.0 * 95.0 * 95.0)) * 0.45;
        }

        float energy = (beamBoost + pulseFlare * 0.72 + burst * 0.35 + igniteBoost) * intro;

        // Silky sheets (sheen = 1) + razor-fine laser filaments (lines = 1)
        float sheenW = isCenter ? 22.0 : 14.0;
        float midW = isCenter ? 5.2 : 3.2;
        float coreW = isCenter ? 1.15 : 0.85;

        float sheen = exp(-(perp * perp) / (2.0 * sheenW * sheenW));
        float mid = exp(-(perp * perp) / (2.0 * midW * midW));
        float core = exp(-(perp * perp) / (2.0 * coreW * coreW));

        vec3 streamCol = mix(cInner, cOuter, abs(norm));
        vec3 ribbonCol = streamCol * sheen * (isCenter ? 0.16 : 0.12) * energy;
        ribbonCol += mix(streamCol, vec3(1.0, 0.35, 0.12), 0.35) * mid * (isCenter ? 0.38 : 0.26) * energy;
        vec3 lineCoreCol = mix(vec3(1.0, 0.72, 0.56), vec3(1.0, 0.96, 0.88), clamp(rightFlare + pulseFlare * 0.5, 0.0, 1.0));
        ribbonCol += lineCoreCol * core * (isCenter ? 0.88 : 0.52) * (0.55 + pulseFlare * 0.6 + rightFlare * 0.85 + burst * 0.25) * intro;

        // Subtle crisp ASCII characters (size = 13, spacing = 1.2, rows = 3) riding neatly along light ribbons
        float rows = isCenter ? 3.0 : mix(3.0, 2.0, isMobile);
        float glyphSize = isCenter ? glyphPxBase : glyphPxBase * (0.95 + abs(xNorm) * 0.32);
        float rowH = glyphSize * 1.05;
        float stepPx = glyphSize * 0.72 * 1.2;
        float rLocal = (perp / rowH) + rows * 0.5;
        if (rLocal >= 0.0 && rLocal < rows) {
          float rIdx = floor(rLocal);
          float cellV = 1.0 - fract(rLocal);
          float rowSpd = spd * (1.0 + (hash21(vec2(rIdx, float(i) * 13.0)) - 0.5) * 0.3);
          float flow = (px.x / stepPx) - u_time * (3.0 * rowSpd);
          float colIdx = floor(flow);
          float cellU = fract(flow);

          // scramble = 0.08, shuffle = 0.4/s
          float scrambler = step(0.92, hash21(vec2(colIdx, rIdx + float(i) * 19.0)));
          float tSlot = scrambler * floor(u_time * 0.4 * 6.0);
          float charIdx = floor(hash21(vec2(colIdx, rIdx + float(i) * 31.0 + tSlot)) * 17.0);

          vec2 atlasUV = vec2((charIdx + mix(0.08, 0.92, cellU)) / 17.0, mix(0.08, 0.92, cellV));
          float glyphMask = texture(u_atlas, atlasUV).a;

          float gHeat = clamp(pulseFlare * 0.75 + rightFlare * 0.85 + centerHeat * 0.35 + burst * 0.25 + igniteBoost, 0.0, 1.0);
          vec3 glyphCol = mix(streamCol * 0.95, vec3(1.0, 0.84, 0.72), gHeat);
          float glyphAlpha = glyphMask * (isCenter ? (0.14 + energy * 0.24) : (0.11 + sheen * energy * 0.26));
          ribbonCol += glyphCol * glyphAlpha;
        }

        col += ribbonCol;
      }

      // Film grain over lit areas only (grain = 0.2 -> subtle noise proportional to light intensity)
      float litLum = max(col.r, max(col.g, col.b));
      float n = (hash21(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.055 * smoothstep(0.02, 0.35, litLum);
      col = max(vec3(0.0), col + n);

      outColor = vec4(col, clamp(litLum * 1.15, 0.0, 1.0));
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("Shader error:", gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "u_res");
  const uDpr = gl.getUniformLocation(prog, "u_dpr");
  const uTime = gl.getUniformLocation(prog, "u_time");
  const uMouse = gl.getUniformLocation(prog, "u_mouse");
  const uBurst = gl.getUniformLocation(prog, "u_burst");
  const uAtlas = gl.getUniformLocation(prog, "u_atlas");
  gl.uniform1i(uAtlas, 0);

  let W = 0, H = 0, dpr = 1;
  const mouse = { x: -999, y: -999, tx: -999, ty: -999 };
  let burstAmp = 0;
  let lastMs = performance.now();
  const startMs = lastMs;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    W = window.innerWidth;
    H = window.innerHeight;
    cv.width = Math.floor(W * dpr);
    cv.height = Math.floor(H * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
  }

  function render(now) {
    const cur = now || performance.now();
    const dt = Math.min((cur - lastMs) / 1000, 0.05);
    lastMs = cur;
    const t = (cur - startMs) / 1000;

    if (mouse.tx > 0) {
      if (mouse.x < 0) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      else { mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12; }
    }
    burstAmp = Math.max(0, burstAmp - dt * 1.15);

    gl.uniform2f(uRes, cv.width, cv.height);
    gl.uniform1f(uDpr, dpr);
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform1f(uBurst, burstAmp);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!reduce && !document.hidden) requestAnimationFrame(render);
  }

  resize();
  requestAnimationFrame(render);
  addEventListener("resize", () => { resize(); if (reduce) requestAnimationFrame(render); });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reduce) { lastMs = performance.now(); requestAnimationFrame(render); }
  });
  addEventListener("pointermove", e => { mouse.tx = e.clientX; mouse.ty = e.clientY; });
  addEventListener("pointerdown", () => { burstAmp = 0.7; });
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
      delete el.dataset.fx;
      fx(el);
      if (onComplete) onComplete();
    }
  }
  requestAnimationFrame(step);
}

function initBootSequence() {
  const overlay = document.getElementById("boot-overlay");
  const brand = document.getElementById("site-brand") || document.querySelector(".header-bar .brand");
  const brandText = brand ? brand.querySelector(".brand-text") : null;

  if (!overlay || !brand) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    overlay.remove();
    document.documentElement.classList.remove("booting");
    document.documentElement.classList.add("boot-ready");
    if (brandText) fx(brandText);
    return;
  }

  // Calculate coordinate delta to dead-center the authentic brand element in the viewport
  const brandRect = brand.getBoundingClientRect();
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const currentCenterX = brandRect.left + brandRect.width / 2;
  const currentCenterY = brandRect.top + brandRect.height / 2;
  const deltaX = centerX - currentCenterX;
  const deltaY = centerY - currentCenterY;
  const scale = window.innerWidth < 768 ? 1.25 : 1.55;

  // Immediately place authentic brand in dead center and reveal it
  if (ANIME) {
    ANIME.set(brand, { x: deltaX, y: deltaY, scale });
  } else {
    brand.style.transform = `translateX(${deltaX}px) translateY(${deltaY}px) scale(${scale})`;
  }
  brand.classList.add("boot-positioned");

  // Step 1: Ignite radiant ember glow in center (120ms) and resolve text once character-by-character
  setTimeout(() => {
    brand.classList.add("boot-ignited");
    if (brandText) {
      resolveBootText(brandText, "Project Hellhound", 420);
    }
  }, 120);

  // Step 2: Overpass IP glide into top-left header position + Anime.js hero choreography
  setTimeout(() => {
    document.documentElement.classList.add("boot-revealing");

    const heroTargets = document.querySelectorAll(".hero h1, .hero .typed, .hero .lead, .hero .btns .btn, .hero .stats .stat");
    if (ANIME) {
      const finishBoot = () => {
        document.documentElement.classList.remove("booting", "boot-revealing");
        document.documentElement.classList.add("boot-ready");
        overlay.remove();
        brand.classList.remove("boot-ignited", "boot-positioned");
        brand.style.transform = "";
        brand.style.transition = "";
        heroTargets.forEach(el => { el.style.transform = ""; el.style.opacity = ""; });
        if (brandText && !brandText.dataset.fx) fx(brandText);
      };
      const tl = ANIME.createTimeline({ onComplete: finishBoot });
      tl.add(brand, {
        x: [deltaX, 0],
        y: [deltaY, 0],
        scale: [scale, 1],
        duration: 1050,
        ease: ANIME.cubicBezier(0.16, 1, 0.3, 1)
      });
      tl.add(overlay, {
        opacity: [1, 0],
        duration: 620,
        ease: "outQuad"
      }, 150);
      if (heroTargets.length) {
        tl.add(heroTargets, {
          translateY: [20, 0],
          opacity: [0, 1],
          duration: 640,
          delay: ANIME.stagger(65),
          ease: "outCubic"
        }, 380);
      }
    } else {
      brand.style.transition = "transform 1.05s cubic-bezier(0.16, 1, 0.3, 1)";
      brand.style.transform = "translate3d(0, 0, 0) scale(1)";
      setTimeout(() => {
        document.documentElement.classList.remove("booting", "boot-revealing");
        document.documentElement.classList.add("boot-ready");
        overlay.remove();
        brand.classList.remove("boot-ignited", "boot-positioned");
        brand.style.transform = "";
        brand.style.transition = "";
        if (brandText && !brandText.dataset.fx) fx(brandText);
      }, 1150);
    }
  }, 1100);
}

const yrEl = document.getElementById("yr");
if (yrEl) yrEl.textContent = new Date().getFullYear();
AudioHUD.init();
initGlyphScramblers();
initHoloTilt();
initBootSequence();
if (window.location.hash && window.location.hash.startsWith("#dossier-")) {
  const targetRepo = window.location.hash.slice("#dossier-".length);
  setTimeout(() => openDossier(targetRepo), 120);
}
