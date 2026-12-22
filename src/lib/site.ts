// Single source of truth for portfolio content and links.

export const links = {
  resume: "/assets/Aniket_Rai_AI_Security_Engineer.pdf",
  roadmap: "https://aniket-guides.vercel.app",
  github: "https://github.com/Aniket-Rai-afk",
  linkedin: "https://www.linkedin.com/in/aniket-rai-694b5b244/",
  email: "aniiket2004@gmail.com",
};

export const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Writing", href: "/blogs" },
  { label: "Roadmap", href: links.roadmap, external: true },
  { label: "Contact", href: "/#contact" },
];

export type Role = {
  title: string;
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

export const skills = [
  { group: "AI and automation", items: "LLM evaluation, prompt engineering, vLLM, Python, FastAPI, REST APIs" },
  { group: "AI integrations", items: "Model Context Protocol (MCP) connectors, structured JSON outputs, self-hosted LLMs" },
  { group: "Security operations", items: "Alert triage, detection engineering, Wazuh, OpenSearch, incident response, SIEM, XDR" },
  { group: "Cloud and infrastructure", items: "AWS EC2, IAM, Linux, Bash, firewalls, pfSense, Suricata, Tailscale, network segmentation" },
  { group: "Offensive and risk", items: "VAPT, OWASP Top 10, vulnerability assessment, least privilege, ISO 27001 reporting" },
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
