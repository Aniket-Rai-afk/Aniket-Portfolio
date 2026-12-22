// Single source of truth for portfolio content and links.

export const links = {
  resume: "/assets/Aniket_Rai_AI_Security_Engineer.pdf",
  roadmap: "https://aniket-guides.vercel.app",
  github: "https://github.com/Aniket-Rai-afk",
  linkedin: "https://www.linkedin.com/in/aniket-rai-694b5b244/",
  email: "aniiket2004@gmail.com",
  instagram: "https://www.instagram.com/bytewithaniket/",
  instagramReels: "https://www.instagram.com/bytewithaniket/reels/",
  youtube: "https://www.youtube.com/@bytewithaniket",
  facebook: "https://www.facebook.com/bytewithaniket",
};

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Videos", href: "/#videos" },
  { label: "Skills", href: "/#skills" },
  { label: "Writing", href: "/blogs" },
  { label: "Roadmap", href: links.roadmap, external: true },
  { label: "Contact", href: "/#contact" },
];

export type Role = {
  title: string;
  summary: string;
  dates: string;
  current?: boolean;
  points: string[];
};

export type Job = {
  company: string;
  place?: string;
  roles: Role[];
};

export const jobs: Job[] = [
  {
    company: "Clarity2Cloud Technology",
    roles: [
      {
        title: "AI Security Engineer",
        summary: "Building AI agents that triage security alerts, and keeping them on a short leash.",
        dates: "Oct 2026 – present",
        current: true,
        points: [
          "Built a Python and FastAPI pipeline that ingests Wazuh alerts, removes duplicates and uses AI agents to triage events and group them into incident timelines for analysts.",
          "Moved AI inference to self-hosted models with API authentication and audit logs, and restricted agents to classification and reporting so analysts keep control of containment.",
          "Created a 40-alert review set to measure triage accuracy, found false positives in routine system events and designed an A/B test for revised prompts.",
          "Configured the network and firewall for the company's on-premises AI migration: VLANs and default-deny rules separating management, application and storage traffic.",
          "Reviewed AI-generated changes for bugs and security issues before deployment.",
        ],
      },
      {
        title: "Cybersecurity Engineer",
        summary: "SIEM rollout, incident response and cloud network security for production systems.",
        dates: "Nov 2025 – Oct 2026",
        points: [
          "Deployed Wazuh SIEM across four production hosts and tested custom detection rules for Kafka, Redis, Docker and SSRF.",
          "Investigated a Kafka Connect SSRF incident through log analysis, mapped it to MITRE ATT&CK and documented the timeline and remediation for management.",
          "Configured pfSense, HAProxy and Suricata IDS on AWS for a digital lender, and scoped IAM permissions for Route 53 certificate validation.",
          "Ran VAPT across AWS environments and added security checks to CI/CD workflows.",
        ],
      },
    ],
  },
  {
    company: "VIT-Stellar Technical Club",
    roles: [
      {
        title: "Chairperson",
        summary: "Ran a 1,500-member technical club, its hackathons and security workshops.",
        dates: "Jan 2024 – Jan 2025",
        points: [
          "Led a technical community of 1,500+ members and organised hackathons, security workshops and training programmes.",
        ],
      },
    ],
  },
  {
    company: "Coal India Limited",
    roles: [
      {
        title: "Network & Infrastructure Intern",
        summary: "Segmented the network into five zones and patched systems.",
        dates: "Aug 2023",
        points: ["Implemented network segmentation across five zones and applied operating system security patches."],
      },
    ],
  },
  {
    company: "YHills",
    roles: [
      {
        title: "Junior Cybersecurity Analyst Intern",
        summary: "Web application testing against the OWASP Top 10.",
        dates: "Dec 2022 – Feb 2023",
        points: ["Tested four web applications against the OWASP Top 10 and documented fixes for 28+ vulnerabilities."],
      },
    ],
  },
];

export const pipeline = [
  {
    step: "Ingest",
    body: "Wazuh alerts stream into a FastAPI service. More than 10,000 live alerts so far.",
    sample: 'rule.id=5710 sshd: attempt to login using a non-existent user  src=185.220.101.4',
  },
  {
    step: "Deduplicate and normalise",
    body: "Repeats collapse into one event, and six different alert formats map onto one schema.",
    sample: "× 37 duplicates folded  → event e-2291",
  },
  {
    step: "Enrich",
    body: "Source IPs are checked against AbuseIPDB so the agent sees reputation, not just an address.",
    sample: "185.220.101.4  abuse_score=100  tor_exit=true",
  },
  {
    step: "Triage",
    body: "AI agents running on self-hosted models classify the event. They can label and report, never contain.",
    sample: 'verdict="escalate"  tactic="T1110 Brute Force"  confidence=0.91',
  },
  {
    step: "Hand to an analyst",
    body: "Related events are grouped into an incident timeline. A person decides what happens next.",
    sample: "incident INC-0412  6 events  awaiting analyst",
  },
];

export const projects = [
  {
    title: "IoT network anomaly detection",
    stack: "CluStream, Page-Hinkley, Python",
    result: "97% detection and over 87% precision across TCP, UDP and ICMP traffic on public IoT datasets.",
    link: "https://github.com/Aniket-Rai-afk/Anomaly-Detection-in-Smart-Home-IoT-Networks",
  },
  {
    title: "Malware detection and classification",
    stack: "Python, scikit-learn",
    result: "Co-developed in a four-person team. 95% accuracy on 10,000+ samples.",
  },
  {
    title: "File integrity monitor",
    stack: "Bash, Linux",
    result: "Detects unauthorised system changes with nine cryptographic checks. Cut audit time by 70% for 50+ users.",
    link: "https://github.com/Aniket-Rai-afk/PROACTIVE-DETECTION-OF-UNAUTHORIZED-SYSTEM-MODIFICATIONS-USING-INTEGRITY-CHECKING",
  },
];

export const certifications = [
  { name: "CompTIA SecAI+ (CY0-001)", issuer: "CompTIA", date: "In progress", inProgress: true },
  { name: "AWS IAM & Cloud Security Specialization", issuer: "Amazon Web Services", date: "2026" },
  { name: "AWS Cloud Practitioner Essentials", issuer: "Amazon Web Services", date: "2026" },
  { name: "AWS Security – Encryption Fundamentals", issuer: "Amazon Web Services", date: "2025" },
  { name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", date: "2024", link: "https://aspen.eccouncil.org/Verify" },
  { name: "ServiceNow training", issuer: "ServiceNow", date: "" },
];

export const roadmapPhases = [
  "Networking",
  "Linux & Windows internals",
  "Python automation",
  "Identity & access",
  "AWS security",
  "SIEM",
  "Threat hunting",
  "Incident response",
  "Web security",
  "SOC & architecture",
];

// Each skill points at where it was actually used.
export type SkillCat = "ai" | "secops" | "infra";

export const skillEvidence: { skill: string; short: string; cat: SkillCat; uses: { where: string; what: string }[] }[] = [
  {
    skill: "Wazuh",
    short: "Wazuh",
    cat: "secops",
    uses: [
      { where: "AI Security Engineer", what: "The triage pipeline ingests live Wazuh alerts, more than 10,000 so far." },
      { where: "Cybersecurity Engineer", what: "Deployed Wazuh across four production hosts with custom rules for Kafka, Redis, Docker and SSRF." },
    ],
  },
  {
    skill: "LLM evaluation",
    short: "LLM evals",
    cat: "ai",
    uses: [
      { where: "AI Security Engineer", what: "Built a 40-alert review set to measure triage accuracy, and designed an A/B test for revised prompts." },
    ],
  },
  {
    skill: "AI guardrails",
    short: "AI guardrails",
    cat: "ai",
    uses: [
      { where: "AI Security Engineer", what: "Restricted agents to classification and reporting so analysts keep control of containment." },
      { where: "AI Security Engineer", what: "Added API authentication and audit logs when inference moved to self-hosted models." },
    ],
  },
  {
    skill: "Self-hosted LLMs",
    short: "vLLM",
    cat: "ai",
    uses: [{ where: "AI Security Engineer", what: "Moved AI inference off third-party APIs onto self-hosted models (vLLM) during the on-premises migration." }],
  },
  {
    skill: "Python and FastAPI",
    short: "Python + FastAPI",
    cat: "ai",
    uses: [
      { where: "AI Security Engineer", what: "The alert pipeline: ingestion, deduplication, normalisation of six formats, and agent orchestration." },
      { where: "Malware classifier", what: "Feature extraction and a scikit-learn model, 95% accuracy on 10,000+ samples." },
    ],
  },
  {
    skill: "Incident response",
    short: "Incident response",
    cat: "secops",
    uses: [{ where: "Cybersecurity Engineer", what: "Investigated a Kafka Connect SSRF incident, mapped it to MITRE ATT&CK and wrote the timeline and remediation." }],
  },
  {
    skill: "Detection engineering",
    short: "Detection rules",
    cat: "secops",
    uses: [{ where: "Cybersecurity Engineer", what: "Wrote and tested custom detection rules for Kafka, Redis, Docker and server-side request forgery." }],
  },
  {
    skill: "Threat intelligence",
    short: "Threat intel",
    cat: "secops",
    uses: [{ where: "AI Security Engineer", what: "Every alert IP is enriched with AbuseIPDB reputation before an agent sees it." }],
  },
  {
    skill: "Network segmentation",
    short: "Segmentation",
    cat: "infra",
    uses: [
      { where: "AI Security Engineer", what: "VLANs and default-deny rules separating management, application and storage traffic for on-prem AI." },
      { where: "Coal India", what: "Segmented the network into five zones." },
      { where: "Cybersecurity Engineer", what: "pfSense, HAProxy and Suricata IDS on AWS for a digital lender." },
    ],
  },
  {
    skill: "AWS and IAM",
    short: "AWS + IAM",
    cat: "infra",
    uses: [
      { where: "Cybersecurity Engineer", what: "VAPT across AWS environments; scoped IAM permissions for Route 53 certificate validation." },
      { where: "Certifications", what: "AWS IAM & Cloud Security Specialization, 2026." },
    ],
  },
  {
    skill: "Machine learning",
    short: "ML",
    cat: "ai",
    uses: [
      { where: "IoT anomaly detection", what: "Streaming detection with CluStream and Page-Hinkley: 97% detection, over 87% precision." },
      { where: "Malware classifier", what: "95% accuracy on 10,000+ samples, built in a team of four." },
    ],
  },
  {
    skill: "Web app testing",
    short: "OWASP testing",
    cat: "secops",
    uses: [{ where: "YHills", what: "Tested four web applications against the OWASP Top 10 and documented fixes for 28+ vulnerabilities." }],
  },
  {
    skill: "Bash and Linux",
    short: "Bash + Linux",
    cat: "infra",
    uses: [{ where: "File integrity monitor", what: "Nine cryptographic checks to catch unauthorised changes; cut audit time by 70%." }],
  },
];

// ByteWithAniket: short Hinglish cybersecurity videos.
// To show the original Reel covers, drop 9:16 images in public/videos/ and set `cover`.
export type Episode = {
  ep: string;
  title: string;
  hook: string;
  tags: string[];
  body: string;
  link: string;
  linkLabel: string;
  cover?: string;
};

export const episodes: Episode[] = [
  {
    ep: "EP02",
    title: "Hidden key, open endpoint",
    hook: "47 requests succeeded without authentication.",
    tags: ["API security", "Authentication", "Rate limiting"],
    body: "I sent 47 requests to an unprotected endpoint in a controlled local test. All 47 succeeded. None were authenticated. Keeping the API key on the server solves only one part of the problem. Who can use the endpoint? How often? How much can each user consume?",
    link: "https://www.instagram.com/reel/DgfPv4RNKLe/",
    linkLabel: "Watch the 47-request demo",
  },
  {
    ep: "EP01",
    title: "Can a browser see your API key?",
    hook: "Can a secret in a .env file reach the browser?",
    tags: ["AI app security", "Frontend", "Secret management"],
    body: "A developer puts an OpenAI API key in a .env file and assumes it stays private. I show how a value used in browser-delivered code becomes visible, and where the key belongs in a client-server design.",
    link: "https://www.instagram.com/reel/DgXdlMFiiVB/",
    linkLabel: "Watch the API key explainer",
  },
  {
    ep: "EP03",
    title: "Will your medical report still be private in 10 years?",
    hook: "An OTP expires in minutes. A medical report stays sensitive for decades.",
    tags: ["Data privacy", "Quantum computing", "Post-quantum crypto"],
    body: "I use that contrast to explain Harvest Now, Decrypt Later, and why organisations are preparing for future threats to encrypted communications.",
    link: "https://www.instagram.com/reel/DhNri_2CaSc/",
    linkLabel: "Watch the privacy explainer",
  },
];
