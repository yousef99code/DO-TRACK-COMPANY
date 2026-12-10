import type { RubricRow, Submission, TaskBrief, TaskItem, Track } from '../types/dotrack';

export const SEED_TRACKS: Track[] = [
  {
    id: 'data-analysis',
    order: 1,
    title: 'Data Analysis',
    subtitle: 'BI, SQL & Executive Analytics',
    description:
      'Turn raw enterprise datasets into executive decisions using SQL, Python, and Power BI across 8 production analytics projects.',
    color: 'cyan',
    icon: 'bar-chart-3',
    active: true,
    techStack: ['SQL', 'Python', 'Pandas', 'Power BI', 'Statistics'],
  },
  {
    id: 'ai-ml',
    order: 2,
    title: 'AI & Machine Learning',
    subtitle: 'ML Pipelines, CV, NLP & RAG',
    description:
      'Train, evaluate, explain, and deploy production ML, Deep Learning, and LLM/RAG systems on real-world benchmarks.',
    color: 'indigo',
    icon: 'brain-circuit',
    active: true,
    techStack: ['Python', 'XGBoost', 'PyTorch', 'HuggingFace', 'FastAPI'],
  },
  {
    id: 'cyber-red',
    order: 3,
    title: 'Cyber Security — Red Team',
    subtitle: 'Offensive Security & Pentesting',
    description:
      'Execute authorized OSINT, OWASP Top 10 web/API exploitation, Active Directory attacks, and executive PTES reporting.',
    color: 'rose',
    icon: 'sword',
    active: true,
    techStack: ['Burp Suite', 'Nmap', 'OWASP', 'BloodHound', 'MITRE ATT&CK'],
  },
  {
    id: 'cyber-blue',
    order: 4,
    title: 'Cyber Security — Blue Team',
    subtitle: 'SOC Operations, DFIR & Threat Hunting',
    description:
      'Master SIEM correlation, PCAP forensics, Sigma/YARA detection engineering, cloud hardening, and NIST incident response.',
    color: 'cyan',
    icon: 'shield-alert',
    active: true,
    techStack: ['Splunk/ELK', 'Wireshark', 'Sigma', 'YARA', 'Velociraptor'],
  },
  {
    id: 'backend-node',
    order: 5,
    title: 'Back-End — Node.js',
    subtitle: 'Scalable APIs, Queues & Microservices',
    description:
      'Architect high-throughput Node.js backends with RBAC, Redis caching, WebSockets, Stripe webhooks, GraphQL, and Docker CI/CD.',
    color: 'emerald',
    icon: 'server',
    active: true,
    techStack: ['Node.js', 'Express', 'Redis', 'Socket.IO', 'Docker'],
  },
  {
    id: 'backend-dotnet',
    order: 6,
    title: 'Back-End — ASP.NET Core',
    subtitle: 'Enterprise C#, Clean Architecture & CQRS',
    description:
      'Build resilient enterprise .NET systems with Clean Architecture, CQRS/MediatR, SignalR, Hangfire, xUnit, and OpenTelemetry.',
    color: 'indigo',
    icon: 'cpu',
    active: true,
    techStack: ['C#', 'ASP.NET Core', 'EF Core', 'SignalR', 'xUnit'],
  },
  {
    id: 'software-testing',
    order: 7,
    title: 'Software Testing & QA',
    subtitle: 'Automation, API, Load & CI/CD QA',
    description:
      'Deliver end-to-end quality engineering with IEEE 829 plans, Playwright E2E, Postman/Newman, k6 load testing, and Allure CI.',
    color: 'amber',
    icon: 'bug-off',
    active: true,
    techStack: ['Playwright', 'Postman', 'k6', 'SQL', 'Allure'],
  },
];

export const SEED_TASKS: TaskItem[] = [
  // 1. DATA ANALYSIS (8)
  {
    id: 'da-1',
    trackId: 'data-analysis',
    order: 1,
    week: 1,
    title: 'E-Commerce Revenue & Cohort Analytics',
    companyScenario:
      'An online marketplace is experiencing declining repeat purchases. Build a full cohort retention model and identify high-LTV categories.',
    deliverables: [
      'Python/Pandas data cleaning pipeline',
      'Monthly Cohort Retention heatmap',
      'Executive LTV growth recommendations',
    ],
    techStack: ['Python', 'Pandas', 'SQL'],
    difficulty: 'Intermediate',
    estimatedHours: 10,
    dataSourceName: 'Kaggle Olist Brazilian E-Commerce',
    dataSourceUrl: 'https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce',
  },
  {
    id: 'da-2',
    trackId: 'data-analysis',
    order: 2,
    week: 1,
    title: 'Healthcare Readmission KPI Dashboard',
    companyScenario:
      'A hospital network wants to reduce 30-day diabetic patient readmissions by analyzing clinical stays, lab procedures, and medication patterns.',
    deliverables: [
      'Star-schema Power BI data model',
      'Readmission rate & length-of-stay DAX KPIs',
      'Interactive 3-page clinical dashboard',
    ],
    techStack: ['Power BI', 'DAX', 'SQL'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'UCI Diabetes 130-US Hospitals',
    dataSourceUrl:
      'https://archive.ics.uci.edu/dataset/296/diabetes+130-us+hospitals+for+years+1999-2008',
  },
  {
    id: 'da-3',
    trackId: 'data-analysis',
    order: 3,
    week: 2,
    title: 'Retail Supply Chain Forecasting',
    companyScenario:
      'A retail chain needs holiday-adjusted weekly sales forecasts across 45 stores to prevent stockouts and overstocking.',
    deliverables: [
      'Seasonality & holiday impact decomposition',
      'Store-level demand forecast workbook',
      'Inventory reorder threshold report',
    ],
    techStack: ['Python', 'Excel', 'Power BI'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'Kaggle Walmart Store Sales',
    dataSourceUrl: 'https://www.kaggle.com/datasets/yasserh/walmart-dataset',
  },
  {
    id: 'da-4',
    trackId: 'data-analysis',
    order: 4,
    week: 2,
    title: 'Telecom Customer Churn BI Suite',
    companyScenario:
      'A telecom operator loses 26% of subscribers annually. Uncover churn root causes across contract types, tenure, and billing tiers.',
    deliverables: [
      'SQL churn segmentation queries',
      'Statistical driver analysis report',
      'Targeted retention action plan',
    ],
    techStack: ['SQL', 'Python', 'Power BI'],
    difficulty: 'Intermediate',
    estimatedHours: 10,
    dataSourceName: 'IBM Telco Customer Churn (Kaggle)',
    dataSourceUrl: 'https://www.kaggle.com/datasets/blastchar/telco-customer-churn',
  },
  {
    id: 'da-5',
    trackId: 'data-analysis',
    order: 5,
    week: 3,
    title: 'Financial Fraud Exploratory Data Analysis',
    companyScenario:
      'A digital bank risk team needs an investigative EDA of imbalanced credit card transactions to establish early anomaly rules.',
    deliverables: [
      'Imbalanced distribution & time-pattern EDA',
      'High-risk transaction rule thresholds',
      'Risk governance summary deck',
    ],
    techStack: ['Python', 'Seaborn', 'SQL'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'Kaggle Credit Card Fraud',
    dataSourceUrl: 'https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud',
  },
  {
    id: 'da-6',
    trackId: 'data-analysis',
    order: 6,
    week: 3,
    title: 'SaaS Subscription & MRR Funnel Analytics',
    companyScenario:
      'A B2B SaaS CFO needs Monthly Recurring Revenue (MRR), Net Revenue Retention (NRR), and expansion/contraction waterfall tracking.',
    deliverables: [
      'MRR Waterfall SQL/Python script',
      'Trial-to-Paid conversion funnel',
      'SaaS board metrics dashboard',
    ],
    techStack: ['SQL', 'Python', 'Power BI'],
    difficulty: 'Advanced',
    estimatedHours: 12,
    dataSourceName: 'Kaggle SaaS Sales Dataset',
    dataSourceUrl: 'https://www.kaggle.com/datasets/nnthanh101/aws-saas-sales',
  },
  {
    id: 'da-7',
    trackId: 'data-analysis',
    order: 7,
    week: 4,
    title: 'Ride-Sharing Spatial Demand Analytics',
    companyScenario:
      'A mobility platform wants to optimize driver allocation during peak hours by analyzing millions of real NYC trip records.',
    deliverables: [
      'Large-scale Parquet ingestion pipeline',
      'Hourly & zone demand heatmaps',
      'Dynamic surge pricing proposal',
    ],
    techStack: ['Python', 'Polars', 'Plotly'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'NYC TLC Trip Record Data',
    dataSourceUrl: 'https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page',
  },
  {
    id: 'da-8',
    trackId: 'data-analysis',
    order: 8,
    week: 4,
    title: 'Executive Boardroom Automated Reporting',
    companyScenario:
      'An investment advisory firm requires an automated macroeconomic report comparing GDP, inflation, and FDI across 10 emerging markets.',
    deliverables: [
      'Automated World Bank API ingestion',
      '15-year comparative trend visuals',
      'Board-ready PDF executive briefing',
    ],
    techStack: ['Python', 'Power BI', 'REST API'],
    difficulty: 'Senior',
    estimatedHours: 14,
    dataSourceName: 'World Bank Open Data',
    dataSourceUrl: 'https://data.worldbank.org/',
  },

  // 2. AI & MACHINE LEARNING (8)
  {
    id: 'ml-1',
    trackId: 'ai-ml',
    order: 1,
    week: 1,
    title: 'End-to-End Customer Churn Pipeline',
    companyScenario:
      'Build a production-ready Scikit-Learn & XGBoost churn prediction pipeline with automated preprocessing and FastAPI inference.',
    deliverables: [
      'Scikit-Learn ColumnTransformer + XGBoost pipeline',
      'Cross-validation & ROC-AUC benchmark',
      'Containerized FastAPI prediction endpoint',
    ],
    techStack: ['Python', 'XGBoost', 'FastAPI'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'Kaggle Telco Customer Churn',
    dataSourceUrl: 'https://www.kaggle.com/datasets/blastchar/telco-customer-churn',
  },
  {
    id: 'ml-2',
    trackId: 'ai-ml',
    order: 2,
    week: 1,
    title: 'Real-Time Credit Scoring & SHAP Explainability',
    companyScenario:
      'A FinTech lender requires a credit default model that provides transparent SHAP reason codes for every loan decision.',
    deliverables: [
      'Feature engineering across multi-table financial data',
      'LightGBM model with SHAP force/summary plots',
      'Explainable scoring API',
    ],
    techStack: ['LightGBM', 'SHAP', 'FastAPI'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'Kaggle Home Credit Default Risk',
    dataSourceUrl: 'https://www.kaggle.com/c/home-credit-default-risk/data',
  },
  {
    id: 'ml-3',
    trackId: 'ai-ml',
    order: 3,
    week: 2,
    title: 'Computer Vision Medical X-Ray Classifier',
    companyScenario:
      'Develop a pneumonia screening assistant using transfer learning (ResNet50/EfficientNet) with Grad-CAM visual heatmaps for radiologists.',
    deliverables: [
      'PyTorch augmentation & transfer learning script',
      'Grad-CAM interpretability overlays',
      'Sensitivity/Specificity clinical report',
    ],
    techStack: ['PyTorch', 'OpenCV', 'Grad-CAM'],
    difficulty: 'Advanced',
    estimatedHours: 16,
    dataSourceName: 'Kaggle Chest X-Ray (Pneumonia)',
    dataSourceUrl: 'https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia',
  },
  {
    id: 'ml-4',
    trackId: 'ai-ml',
    order: 4,
    week: 2,
    title: 'Arabic/English Sentiment & Intent NLP Engine',
    companyScenario:
      'Fine-tune a multilingual Transformer (XLM-RoBERTa/AraBERT) to classify customer support reviews and intent in real time.',
    deliverables: [
      'Fine-tuned Hugging Face model weights',
      'F1-score & confusion matrix evaluation',
      'Interactive Gradio inference demo',
    ],
    techStack: ['PyTorch', 'Transformers', 'Gradio'],
    difficulty: 'Advanced',
    estimatedHours: 16,
    dataSourceName: 'Hugging Face Datasets Hub',
    dataSourceUrl: 'https://huggingface.co/datasets',
  },
  {
    id: 'ml-5',
    trackId: 'ai-ml',
    order: 5,
    week: 3,
    title: 'Demand Forecasting Time-Series Engine',
    companyScenario:
      'Forecast daily item-level sales across multiple retail stores using lag features, rolling windows, and Prophet/LightGBM.',
    deliverables: [
      'TimeSeriesSplit validation framework',
      'Prophet vs LightGBM SMAPE benchmark',
      'Multi-horizon forecast API',
    ],
    techStack: ['Python', 'Prophet', 'LightGBM'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'Kaggle Store Item Demand',
    dataSourceUrl: 'https://www.kaggle.com/c/demand-forecasting-kernels-only/data',
  },
  {
    id: 'ml-6',
    trackId: 'ai-ml',
    order: 6,
    week: 3,
    title: 'RAG Enterprise Knowledge Assistant',
    companyScenario:
      'Build a Retrieval-Augmented Generation assistant over technical ArXiv papers with vector search and grounded source citations.',
    deliverables: [
      'Document chunking + FAISS/Chroma vector store',
      'Hallucination-guarded RAG pipeline with citations',
      'Deployed Streamlit Q&A interface',
    ],
    techStack: ['LangChain', 'FAISS', 'Streamlit'],
    difficulty: 'Senior',
    estimatedHours: 18,
    dataSourceName: 'Hugging Face / ArXiv Corpus',
    dataSourceUrl: 'https://huggingface.co/models',
  },
  {
    id: 'ml-7',
    trackId: 'ai-ml',
    order: 7,
    week: 4,
    title: 'Anomaly Detection in Industrial IoT',
    companyScenario:
      'Predict jet engine Remaining Useful Life (RUL) and detect sensor anomalies before catastrophic equipment failure.',
    deliverables: [
      'Multivariate sensor feature extraction',
      'Isolation Forest / LSTM autoencoder model',
      'Predictive maintenance alert dashboard',
    ],
    techStack: ['PyTorch', 'Scikit-Learn', 'Plotly'],
    difficulty: 'Senior',
    estimatedHours: 16,
    dataSourceName: 'NASA Turbofan Engine Degradation',
    dataSourceUrl: 'https://www.kaggle.com/datasets/behrad3d/nasa-cmaps',
  },
  {
    id: 'ml-8',
    trackId: 'ai-ml',
    order: 8,
    week: 4,
    title: 'MLOps Model Deployment & Drift Monitoring',
    companyScenario:
      'Productionize a classification model with MLflow experiment tracking, Docker packaging, and automated data drift alerts.',
    deliverables: [
      'MLflow model registry & versioned artifacts',
      'Dockerized FastAPI service with Prometheus metrics',
      'Evidently AI data drift monitoring report',
    ],
    techStack: ['MLflow', 'Docker', 'Evidently'],
    difficulty: 'Senior',
    estimatedHours: 16,
    dataSourceName: 'UCI Adult Income Dataset',
    dataSourceUrl: 'https://archive.ics.uci.edu/dataset/2/adult',
  },

  // 3. CYBER SECURITY — RED TEAM (8)
  {
    id: 'red-1',
    trackId: 'cyber-red',
    order: 1,
    week: 1,
    title: 'External OSINT & Attack Surface Mapping',
    companyScenario:
      'Conduct authorized passive and active reconnaissance to enumerate exposed subdomains, certificates, and open services.',
    deliverables: [
      'Subdomain & port inventory matrix',
      'Shodan exposed-service risk analysis',
      'Attack surface reduction report',
    ],
    techStack: ['Shodan', 'Amass', 'Nmap'],
    difficulty: 'Intermediate',
    estimatedHours: 10,
    dataSourceName: 'Shodan & OWASP Amass',
    dataSourceUrl: 'https://www.shodan.io/',
  },
  {
    id: 'red-2',
    trackId: 'cyber-red',
    order: 2,
    week: 1,
    title: 'Web App Pentest & OWASP Top 10 Exploitation',
    companyScenario:
      'Perform a full black-box web pentest against a modern SPA e-commerce target and document reproducible PoCs.',
    deliverables: [
      '10+ exploited OWASP Top 10 findings',
      'Burp Suite HTTP request/response PoCs',
      'Developer remediation code snippets',
    ],
    techStack: ['Burp Suite', 'OWASP', 'DevTools'],
    difficulty: 'Intermediate',
    estimatedHours: 14,
    dataSourceName: 'OWASP Juice Shop',
    dataSourceUrl: 'https://owasp.org/www-project-juice-shop/',
  },
  {
    id: 'red-3',
    trackId: 'cyber-red',
    order: 3,
    week: 2,
    title: 'Active Directory Enumeration & Kerberoasting',
    companyScenario:
      'Simulate an internal enterprise breach by mapping AD attack paths with BloodHound and escalating to Domain Admin.',
    deliverables: [
      'BloodHound attack path graph',
      'Kerberoasting & Pass-the-Hash PoC',
      'AD hardening & tiering recommendations',
    ],
    techStack: ['BloodHound', 'Impacket', 'Hashcat'],
    difficulty: 'Advanced',
    estimatedHours: 16,
    dataSourceName: 'Hack The Box AD Labs',
    dataSourceUrl: 'https://www.hackthebox.com/',
  },
  {
    id: 'red-4',
    trackId: 'cyber-red',
    order: 4,
    week: 2,
    title: 'API Security & BOLA/IDOR Audit',
    companyScenario:
      'Audit a microservices-based connected-car API for Broken Object-Level Authorization, JWT flaws, and mass assignment.',
    deliverables: [
      'OWASP API Top 10 vulnerability report',
      'Postman exploit collection',
      'API gateway authorization fixes',
    ],
    techStack: ['Burp Suite', 'Postman', 'JWT_Tool'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'OWASP crAPI Vulnerable API',
    dataSourceUrl: 'https://github.com/OWASP/crAPI',
  },
  {
    id: 'red-5',
    trackId: 'cyber-red',
    order: 5,
    week: 3,
    title: 'Privilege Escalation & Post-Exploitation',
    companyScenario:
      'Escalate from a low-privilege foothold to Root/SYSTEM on Linux and Windows hosts via misconfigurations and GTFOBins.',
    deliverables: [
      'LinPEAS/WinPEAS enumeration logs',
      'SUID, Cron, and Service abuse PoCs',
      'Host hardening checklist',
    ],
    techStack: ['Linux', 'Windows', 'GTFOBins'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'GTFOBins & VulnHub',
    dataSourceUrl: 'https://gtfobins.github.io/',
  },
  {
    id: 'red-6',
    trackId: 'cyber-red',
    order: 6,
    week: 3,
    title: 'Phishing Simulation & Social Engineering',
    companyScenario:
      'Design an authorized phishing resilience campaign aligned with MITRE ATT&CK Initial Access techniques and metrics.',
    deliverables: [
      'GoPhish campaign architecture & templates',
      'Click/credential submission risk metrics',
      'Employee security awareness playbook',
    ],
    techStack: ['GoPhish', 'MITRE ATT&CK', 'SPF/DMARC'],
    difficulty: 'Intermediate',
    estimatedHours: 10,
    dataSourceName: 'MITRE ATT&CK Initial Access',
    dataSourceUrl: 'https://attack.mitre.org/tactics/TA0001/',
  },
  {
    id: 'red-7',
    trackId: 'cyber-red',
    order: 7,
    week: 4,
    title: 'Network Pivoting & Lateral Movement',
    companyScenario:
      'Bypass a DMZ firewall using SOCKS tunneling and Ligolo-ng/Chisel to reach segmented internal corporate subnets.',
    deliverables: [
      'Multi-hop network pivot diagram',
      'Ligolo-ng/Chisel tunnel configuration log',
      'Network segmentation remediation guide',
    ],
    techStack: ['Ligolo-ng', 'Chisel', 'SSH'],
    difficulty: 'Senior',
    estimatedHours: 16,
    dataSourceName: 'TryHackMe Red Team Path',
    dataSourceUrl: 'https://tryhackme.com/',
  },
  {
    id: 'red-8',
    trackId: 'cyber-red',
    order: 8,
    week: 4,
    title: 'Executive Pentest Report & CVSS Matrix',
    companyScenario:
      'Deliver a CISO-ready penetration test report following PTES standards with CVSS v3.1 scoring and prioritized SLA timelines.',
    deliverables: [
      'Non-technical Executive Summary',
      'Technical findings with CVSS v3.1 vectors',
      '30/60/90-day remediation roadmap',
    ],
    techStack: ['PTES', 'CVSS v3.1', 'NVD'],
    difficulty: 'Senior',
    estimatedHours: 12,
    dataSourceName: 'NIST NVD CVE Database',
    dataSourceUrl: 'https://nvd.nist.gov/',
  },

  // 4. CYBER SECURITY — BLUE TEAM (8)
  {
    id: 'blue-1',
    trackId: 'cyber-blue',
    order: 1,
    week: 1,
    title: 'Enterprise SIEM Log Ingestion & Correlation',
    companyScenario:
      'Ingest enterprise attack datasets into Splunk/ELK and engineer high-fidelity correlation rules with minimal false positives.',
    deliverables: [
      '5 production SPL/KQL correlation rules',
      'SOC real-time alert dashboard',
      'False-positive tuning documentation',
    ],
    techStack: ['Splunk/ELK', 'SPL/KQL', 'Sysmon'],
    difficulty: 'Intermediate',
    estimatedHours: 14,
    dataSourceName: 'Splunk Attack Data / CIC-IDS2017',
    dataSourceUrl: 'https://github.com/splunk/attack_data',
  },
  {
    id: 'blue-2',
    trackId: 'cyber-blue',
    order: 2,
    week: 1,
    title: 'Network Packet Forensics & C2 Hunting',
    companyScenario:
      'Investigate an IDS alert by analyzing real malware PCAP captures to extract payloads, infected hosts, and C2 infrastructure.',
    deliverables: [
      'Wireshark/Zeek packet investigation log',
      'Extracted IOC list (IPs, domains, hashes)',
      'Chronological attack timeline',
    ],
    techStack: ['Wireshark', 'Zeek', 'NetworkMiner'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'Malware-Traffic-Analysis.net',
    dataSourceUrl: 'https://www.malware-traffic-analysis.net/',
  },
  {
    id: 'blue-3',
    trackId: 'cyber-blue',
    order: 3,
    week: 2,
    title: 'Threat Hunting with MITRE ATT&CK & Sigma',
    companyScenario:
      'Write custom Sigma detection rules for PowerShell obfuscation and credential dumping, mapped directly to MITRE ATT&CK.',
    deliverables: [
      '4 validated Sigma YAML detection rules',
      'MITRE ATT&CK Navigator coverage layer',
      'Proactive threat hunting hypothesis report',
    ],
    techStack: ['Sigma', 'MITRE ATT&CK', 'YAML'],
    difficulty: 'Advanced',
    estimatedHours: 12,
    dataSourceName: 'SigmaHQ Official Repository',
    dataSourceUrl: 'https://github.com/SigmaHQ/sigma',
  },
  {
    id: 'blue-4',
    trackId: 'cyber-blue',
    order: 4,
    week: 2,
    title: 'Phishing Header & Malware Static Triage',
    companyScenario:
      'Triage a targeted executive phishing email, validate SPF/DKIM/DMARC headers, and perform safe static hash/YARA analysis.',
    deliverables: [
      'Email header forensic breakdown',
      'Custom YARA rule for payload family',
      'Gateway blocklist & containment ticket',
    ],
    techStack: ['YARA', 'MalwareBazaar', 'VirusTotal'],
    difficulty: 'Intermediate',
    estimatedHours: 10,
    dataSourceName: 'Abuse.ch MalwareBazaar',
    dataSourceUrl: 'https://bazaar.abuse.ch/',
  },
  {
    id: 'blue-5',
    trackId: 'cyber-blue',
    order: 5,
    week: 3,
    title: 'Endpoint Detection & IR Playbook',
    companyScenario:
      'Use Velociraptor/DFIR methodologies to collect endpoint triage artifacts and build an automated ransomware containment playbook.',
    deliverables: [
      'Endpoint artifact collection checklist',
      'Step-by-step Ransomware IR Playbook',
      'Escalation & communication matrix',
    ],
    techStack: ['Velociraptor', 'DFIR', 'Sysmon'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'The DFIR Report Case Studies',
    dataSourceUrl: 'https://thedfirreport.com/',
  },
  {
    id: 'blue-6',
    trackId: 'cyber-blue',
    order: 6,
    week: 3,
    title: 'Cloud IAM Hardening & Audit',
    companyScenario:
      'Audit a cloud environment against CIS Benchmarks to remediate overly permissive IAM roles, public S3 buckets, and logging gaps.',
    deliverables: [
      'CIS Benchmark gap assessment',
      'Least-privilege IAM policy JSONs',
      'Automated hardening script',
    ],
    techStack: ['CIS Benchmarks', 'IAM', 'CloudTrail'],
    difficulty: 'Advanced',
    estimatedHours: 12,
    dataSourceName: 'CIS Security Benchmarks',
    dataSourceUrl: 'https://www.cisecurity.org/cis-benchmarks',
  },
  {
    id: 'blue-7',
    trackId: 'cyber-blue',
    order: 7,
    week: 4,
    title: 'Vulnerability Management & KEV Pipeline',
    companyScenario:
      'Prioritize enterprise patching by cross-referencing asset inventories with CISA Known Exploited Vulnerabilities (KEV) and EPSS.',
    deliverables: [
      'Python script ingesting CISA KEV JSON',
      'Risk-based patch SLA matrix',
      'Executive vulnerability trend report',
    ],
    techStack: ['Python', 'CISA KEV', 'NVD'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'CISA KEV Catalog',
    dataSourceUrl: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
  },
  {
    id: 'blue-8',
    trackId: 'cyber-blue',
    order: 8,
    week: 4,
    title: 'Post-Incident Root Cause Forensics Report',
    companyScenario:
      'Compile a formal NIST SP 800-61 post-incident root cause analysis detailing initial vector, dwell time, and permanent controls.',
    deliverables: [
      'NIST SP 800-61 compliant RCA report',
      'Lessons learned & control gap matrix',
      'Executive sign-off presentation',
    ],
    techStack: ['NIST SP 800-61', 'DFIR', 'SOC'],
    difficulty: 'Senior',
    estimatedHours: 12,
    dataSourceName: 'NIST SP 800-61 Rev. 2',
    dataSourceUrl: 'https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final',
  },

  // 5. BACK-END — NODE.JS (8)
  {
    id: 'node-1',
    trackId: 'backend-node',
    order: 1,
    week: 1,
    title: 'Multi-Tenant Auth & RBAC Microservice',
    companyScenario:
      'Build a hardened authentication service with JWT Access/Refresh rotation, bcrypt hashing, and Role-Based Access Control.',
    deliverables: [
      'Express/TypeScript Auth REST API',
      'Refresh token revocation & RBAC middleware',
      'Postman collection & security tests',
    ],
    techStack: ['Node.js', 'Express', 'JWT', 'PostgreSQL'],
    difficulty: 'Intermediate',
    estimatedHours: 14,
    dataSourceName: 'OWASP Auth Cheat Sheet',
    dataSourceUrl: 'https://cheatsheetseries.owasp.org/',
  },
  {
    id: 'node-2',
    trackId: 'backend-node',
    order: 2,
    week: 1,
    title: 'High-Throughput E-Commerce API + Redis',
    companyScenario:
      'Engineer a product catalog & checkout REST API with Redis cache-aside, pagination, filtering, and rate limiting.',
    deliverables: [
      'Full CRUD e-commerce API',
      'Redis caching layer with invalidation',
      'Latency benchmark before/after caching',
    ],
    techStack: ['Node.js', 'Redis', 'MongoDB/PG'],
    difficulty: 'Intermediate',
    estimatedHours: 14,
    dataSourceName: 'FakeStore API Spec',
    dataSourceUrl: 'https://fakestoreapi.com/',
  },
  {
    id: 'node-3',
    trackId: 'backend-node',
    order: 3,
    week: 2,
    title: 'Real-Time Chat & Presence Engine',
    companyScenario:
      'Develop a horizontally scalable WebSocket chat server with typing indicators, online presence, and Redis Pub/Sub adapter.',
    deliverables: [
      'Socket.IO server with JWT handshake',
      'Redis Pub/Sub multi-instance scaling',
      'Persistent message history schema',
    ],
    techStack: ['Socket.IO', 'Redis', 'Node.js'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'Socket.IO v4 Docs',
    dataSourceUrl: 'https://socket.io/docs/v4/',
  },
  {
    id: 'node-4',
    trackId: 'backend-node',
    order: 4,
    week: 2,
    title: 'Event-Driven Order Processing Queue',
    companyScenario:
      'Decouple order creation from invoice PDF generation and email dispatch using BullMQ/RabbitMQ with dead-letter queues.',
    deliverables: [
      'Producer & worker microservices',
      'Exponential backoff retry & DLQ handling',
      'Queue health monitoring endpoint',
    ],
    techStack: ['BullMQ', 'RabbitMQ', 'Redis'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'BullMQ Official Docs',
    dataSourceUrl: 'https://docs.bullmq.io/',
  },
  {
    id: 'node-5',
    trackId: 'backend-node',
    order: 5,
    week: 3,
    title: 'Payment Gateway & Idempotent Webhooks',
    companyScenario:
      'Integrate Stripe Checkout & Payment Intents with cryptographic webhook signature verification and idempotency keys.',
    deliverables: [
      'Stripe test-mode payment endpoints',
      'Verified webhook handler with idempotency',
      'Audit-ready transaction ledger table',
    ],
    techStack: ['Node.js', 'Stripe API', 'Webhooks'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'Stripe API Sandbox',
    dataSourceUrl: 'https://docs.stripe.com/api',
  },
  {
    id: 'node-6',
    trackId: 'backend-node',
    order: 6,
    week: 3,
    title: 'GraphQL Federated Analytics API',
    companyScenario:
      'Build an Apollo GraphQL API for nested social/analytics data while eliminating N+1 database queries via DataLoader.',
    deliverables: [
      'Typed GraphQL schema & resolvers',
      'DataLoader batching implementation',
      'Query complexity & depth limiting',
    ],
    techStack: ['Apollo Server', 'GraphQL', 'DataLoader'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'Apollo GraphQL Docs',
    dataSourceUrl: 'https://www.apollographql.com/docs/',
  },
  {
    id: 'node-7',
    trackId: 'backend-node',
    order: 7,
    week: 4,
    title: 'S3 Pre-Signed File Upload Pipeline',
    companyScenario:
      'Allow clients to upload large media securely directly to S3/MinIO via pre-signed URLs with MIME validation and virus-scan hooks.',
    deliverables: [
      'Pre-signed URL generator endpoint',
      'File metadata & quota tracking',
      'MinIO local Docker setup',
    ],
    techStack: ['AWS S3', 'MinIO', 'Node.js'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'MinIO S3 API Docs',
    dataSourceUrl: 'https://min.io/docs/minio/linux/index.html',
  },
  {
    id: 'node-8',
    trackId: 'backend-node',
    order: 8,
    week: 4,
    title: 'Production Observability & Docker CI/CD',
    companyScenario:
      'Package the backend in multi-stage Docker containers with OpenTelemetry tracing, Pino structured logs, and GitHub Actions.',
    deliverables: [
      'Multi-stage Dockerfile + Compose',
      'Jest/Supertest integration test suite',
      'GitHub Actions CI/CD workflow',
    ],
    techStack: ['Docker', 'OpenTelemetry', 'GitHub Actions'],
    difficulty: 'Senior',
    estimatedHours: 16,
    dataSourceName: 'OpenTelemetry JS Docs',
    dataSourceUrl: 'https://opentelemetry.io/docs/languages/js/',
  },

  // 6. BACK-END — ASP.NET CORE (8)
  {
    id: 'net-1',
    trackId: 'backend-dotnet',
    order: 1,
    week: 1,
    title: 'Clean Architecture Enterprise Identity API',
    companyScenario:
      'Architect a modular ASP.NET Core 8 Web API with Clean Architecture, ASP.NET Identity, and Policy-based JWT auth.',
    deliverables: [
      '4-layer Clean Architecture solution',
      'JWT + Refresh Token rotation',
      'Swagger OAuth2/Bearer documentation',
    ],
    techStack: ['C#', 'ASP.NET Core', 'EF Core'],
    difficulty: 'Intermediate',
    estimatedHours: 14,
    dataSourceName: 'Microsoft ASP.NET Core Docs',
    dataSourceUrl: 'https://learn.microsoft.com/en-us/aspnet/core/',
  },
  {
    id: 'net-2',
    trackId: 'backend-dotnet',
    order: 2,
    week: 1,
    title: 'FinTech Double-Entry Ledger & ACID API',
    companyScenario:
      'Design a banking-grade transfer API using double-entry bookkeeping, serializable SQL transactions, and optimistic concurrency.',
    deliverables: [
      'Double-entry ledger EF Core schema',
      'ACID atomic transfer service',
      'Concurrency conflict test suite',
    ],
    techStack: ['C#', 'SQL Server', 'EF Core'],
    difficulty: 'Advanced',
    estimatedHours: 16,
    dataSourceName: 'Open Banking UK Specs',
    dataSourceUrl: 'https://standards.openbanking.org.uk/',
  },
  {
    id: 'net-3',
    trackId: 'backend-dotnet',
    order: 3,
    week: 2,
    title: 'Inventory & CQRS/MediatR Microservice',
    companyScenario:
      'Separate high-volume catalog reads (Dapper) from transactional writes (EF Core) using MediatR and FluentValidation.',
    deliverables: [
      'CQRS Commands, Queries & Handlers',
      'FluentValidation MediatR pipeline behavior',
      'Global ProblemDetails exception middleware',
    ],
    techStack: ['MediatR', 'Dapper', 'FluentValidation'],
    difficulty: 'Advanced',
    estimatedHours: 15,
    dataSourceName: 'Northwind / AdventureWorks DB',
    dataSourceUrl: 'https://github.com/microsoft/sql-server-samples',
  },
  {
    id: 'net-4',
    trackId: 'backend-dotnet',
    order: 4,
    week: 2,
    title: 'Real-Time SignalR Notification Hub',
    companyScenario:
      'Build a live order tracking and admin telemetry hub using authenticated SignalR groups and Redis backplane.',
    deliverables: [
      'JWT-secured SignalR Hub',
      'Group & user-targeted push events',
      'Interactive real-time test client',
    ],
    techStack: ['SignalR', 'WebSockets', 'Redis'],
    difficulty: 'Advanced',
    estimatedHours: 12,
    dataSourceName: 'ASP.NET Core SignalR Docs',
    dataSourceUrl: 'https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction',
  },
  {
    id: 'net-5',
    trackId: 'backend-dotnet',
    order: 5,
    week: 3,
    title: 'Distributed Caching & Hangfire Jobs',
    companyScenario:
      'Offload heavy monthly invoice generation and email reminders to Hangfire while caching hot queries in Redis.',
    deliverables: [
      'IDistributedCache Redis integration',
      'Hangfire recurring & fire-and-forget jobs',
      'Secured Hangfire dashboard',
    ],
    techStack: ['Hangfire', 'Redis', 'ASP.NET Core'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'Hangfire Documentation',
    dataSourceUrl: 'https://docs.hangfire.io/',
  },
  {
    id: 'net-6',
    trackId: 'backend-dotnet',
    order: 6,
    week: 3,
    title: 'Healthcare REST/gRPC Appointment Service',
    companyScenario:
      'Implement a high-speed gRPC + REST appointment microservice aligned with HL7 FHIR patient resource structures.',
    deliverables: [
      'Protobuf gRPC service + REST gateway',
      'Audit logging for PHI access',
      'Rate limiting & API versioning',
    ],
    techStack: ['gRPC', 'ASP.NET Core', 'FHIR'],
    difficulty: 'Advanced',
    estimatedHours: 15,
    dataSourceName: 'HL7 FHIR Public Test Server',
    dataSourceUrl: 'https://hapi.fhir.org/',
  },
  {
    id: 'net-7',
    trackId: 'backend-dotnet',
    order: 7,
    week: 4,
    title: 'Payment Reconciliation & Outbox Pattern',
    companyScenario:
      'Guarantee reliable event publishing after Stripe payments using the Transactional Outbox Pattern in SQL Server.',
    deliverables: [
      'Outbox table & background dispatcher',
      'Stripe .NET SDK webhook processor',
      'Idempotent consumer verification',
    ],
    techStack: ['Stripe .NET', 'Outbox Pattern', 'C#'],
    difficulty: 'Senior',
    estimatedHours: 16,
    dataSourceName: 'Stripe .NET SDK Docs',
    dataSourceUrl: 'https://docs.stripe.com/api?lang=dotnet',
  },
  {
    id: 'net-8',
    trackId: 'backend-dotnet',
    order: 8,
    week: 4,
    title: 'Kubernetes-Ready Observability & xUnit',
    companyScenario:
      'Deliver production readiness with xUnit + Testcontainers integration tests, Serilog, OpenTelemetry, and Docker.',
    deliverables: [
      'xUnit + Moq + Testcontainers suite',
      'Serilog & OpenTelemetry traces/metrics',
      'Multi-stage Docker & health checks',
    ],
    techStack: ['xUnit', 'Testcontainers', 'OpenTelemetry'],
    difficulty: 'Senior',
    estimatedHours: 16,
    dataSourceName: '.NET Testing Guide',
    dataSourceUrl: 'https://learn.microsoft.com/en-us/dotnet/core/testing/',
  },

  // 7. SOFTWARE TESTING & QA (8)
  {
    id: 'qa-1',
    trackId: 'software-testing',
    order: 1,
    week: 1,
    title: 'End-to-End Test Strategy & IEEE 829 Plan',
    companyScenario:
      'Author a complete QA strategy, risk matrix, and Requirements Traceability Matrix (RTM) for a high-traffic checkout release.',
    deliverables: [
      'IEEE 829 Master Test Plan',
      'Requirements Traceability Matrix (RTM)',
      '35+ structured test cases',
    ],
    techStack: ['IEEE 829', 'RTM', 'Test Planning'],
    difficulty: 'Intermediate',
    estimatedHours: 10,
    dataSourceName: 'DemoQA Target Platform',
    dataSourceUrl: 'https://demoqa.com/',
  },
  {
    id: 'qa-2',
    trackId: 'software-testing',
    order: 2,
    week: 1,
    title: 'Automated UI Regression with Playwright',
    companyScenario:
      'Build a scalable Page Object Model (POM) E2E automation framework covering auth, cart, and checkout flows in parallel.',
    deliverables: [
      'Playwright/TypeScript POM architecture',
      '15+ parallel E2E regression specs',
      'Auto-captured trace & failure screenshots',
    ],
    techStack: ['Playwright', 'TypeScript', 'POM'],
    difficulty: 'Advanced',
    estimatedHours: 16,
    dataSourceName: 'SauceDemo & AutomationExercise',
    dataSourceUrl: 'https://www.saucedemo.com/',
  },
  {
    id: 'qa-3',
    trackId: 'software-testing',
    order: 3,
    week: 2,
    title: 'REST API Contract & Security QA Suite',
    companyScenario:
      'Automate CRUD, JSON schema validation, negative auth tests, and CLI reporting against a live hotel booking API.',
    deliverables: [
      'Postman collection with JS assertions',
      'JSON Schema contract tests',
      'Newman HTML execution report',
    ],
    techStack: ['Postman', 'Newman', 'JavaScript'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'Restful-Booker Live API',
    dataSourceUrl: 'https://restful-booker.herokuapp.com/',
  },
  {
    id: 'qa-4',
    trackId: 'software-testing',
    order: 4,
    week: 2,
    title: 'Load & Stress Engineering with k6',
    companyScenario:
      'Simulate 1,000+ concurrent virtual users with ramp-up, spike, and soak profiles to identify P95 latency bottlenecks.',
    deliverables: [
      'k6 JavaScript load/stress/spike scripts',
      'P95, P99 & error-rate SLA report',
      'Bottleneck & capacity recommendations',
    ],
    techStack: ['k6', 'JMeter', 'Performance QA'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'k6 Official Test Target',
    dataSourceUrl: 'https://test.k6.io/',
  },
  {
    id: 'qa-5',
    trackId: 'software-testing',
    order: 5,
    week: 3,
    title: 'Mobile & Cross-Browser Compatibility Matrix',
    companyScenario:
      'Validate responsive layouts, touch targets, and WCAG 2.1 accessibility across Chromium, WebKit, Firefox, and mobile viewports.',
    deliverables: [
      'Playwright multi-device test matrix',
      'Lighthouse & Axe WCAG 2.1 audit',
      'Visual regression defect log',
    ],
    techStack: ['Playwright', 'WCAG 2.1', 'Lighthouse'],
    difficulty: 'Intermediate',
    estimatedHours: 10,
    dataSourceName: 'W3C WAI Evaluation Guide',
    dataSourceUrl: 'https://www.w3.org/WAI/test-evaluate/',
  },
  {
    id: 'qa-6',
    trackId: 'software-testing',
    order: 6,
    week: 3,
    title: 'SQL Database Integrity & Migration QA',
    companyScenario:
      'Verify referential integrity, null constraints, and zero data loss during a simulated enterprise database schema migration.',
    deliverables: [
      'SQL data validation & reconciliation queries',
      'Duplicate & orphan record audit',
      'Migration sign-off report',
    ],
    techStack: ['SQL', 'Data QA', 'PostgreSQL'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    dataSourceName: 'Chinook Sample Database',
    dataSourceUrl: 'https://github.com/lerocha/chinook-database',
  },
  {
    id: 'qa-7',
    trackId: 'software-testing',
    order: 7,
    week: 4,
    title: 'CI/CD Continuous Testing & Allure Reports',
    companyScenario:
      'Integrate UI and API test suites into GitHub Actions to run automatically on every Pull Request with live Allure reports.',
    deliverables: [
      'GitHub Actions CI testing workflow',
      'Published Allure interactive HTML report',
      'Automated Slack/PR status summary',
    ],
    techStack: ['GitHub Actions', 'Allure', 'CI/CD'],
    difficulty: 'Advanced',
    estimatedHours: 14,
    dataSourceName: 'Allure Framework Docs',
    dataSourceUrl: 'https://allurereport.org/docs/',
  },
  {
    id: 'qa-8',
    trackId: 'software-testing',
    order: 8,
    week: 4,
    title: 'Exploratory Bug Triage & Release Sign-Off',
    companyScenario:
      'Run time-boxed exploratory charters, author high-signal bug reports with network logs, and deliver a Go/No-Go release memo.',
    deliverables: [
      '10+ detailed bug reports (Severity/Priority)',
      'Root cause & defect density metrics',
      'Production Go/No-Go sign-off report',
    ],
    techStack: ['Exploratory QA', 'DevTools', 'Jira'],
    difficulty: 'Senior',
    estimatedHours: 12,
    dataSourceName: 'OWASP DefectDojo Workflow',
    dataSourceUrl: 'https://github.com/DefectDojo/django-DefectDojo',
  },
];

export const TRACK_RUBRICS: Record<string, RubricRow[]> = {
  'data-analysis': [
    {
      criterion: 'Data Hygiene & SQL/Python Pipeline',
      expectations: 'Reproducible cleaning, zero unhandled nulls, accurate joins & schemas.',
      weight: 25,
    },
    {
      criterion: 'Analytical Depth & KPI Accuracy',
      expectations: 'Validated DAX/SQL metrics, cohort/statistical rigor, anomaly checks.',
      weight: 30,
    },
    {
      criterion: 'Executive Dashboard & Visual UX',
      expectations: 'Clean layout, intuitive drill-downs, clear labeling & color hierarchy.',
      weight: 25,
    },
    {
      criterion: 'Business Recommendations & Docs',
      expectations: 'Actionable ROI-focused insights and well-documented GitHub README.',
      weight: 20,
    },
  ],
  'ai-ml': [
    {
      criterion: 'Data Preprocessing & Feature Engineering',
      expectations: 'Leak-free pipelines, proper splits, domain-informed features.',
      weight: 25,
    },
    {
      criterion: 'Model Performance & Validation',
      expectations: 'Appropriate metrics (ROC-AUC/F1/SMAPE), baselines & error analysis.',
      weight: 30,
    },
    {
      criterion: 'Explainability & Production Readiness',
      expectations: 'SHAP/Grad-CAM/citations, clean FastAPI/Docker inference code.',
      weight: 25,
    },
    {
      criterion: 'Reproducibility & Technical Report',
      expectations: 'Pinned dependencies, experiment logs, and clear architecture docs.',
      weight: 20,
    },
  ],
  'cyber-red': [
    {
      criterion: 'Reconnaissance & Attack Path Coverage',
      expectations: 'Thorough enumeration, accurate scope mapping & MITRE ATT&CK alignment.',
      weight: 25,
    },
    {
      criterion: 'Exploitation & Reproducible PoCs',
      expectations: 'Verified exploits with clean Burp/terminal evidence and zero guesswork.',
      weight: 30,
    },
    {
      criterion: 'Risk Scoring & Business Impact',
      expectations: 'Accurate CVSS v3.1 vectors and clear business-impact articulation.',
      weight: 25,
    },
    {
      criterion: 'Remediation & Executive Reporting',
      expectations: 'Actionable developer fixes and CISO-ready PTES report structure.',
      weight: 20,
    },
  ],
  'cyber-blue': [
    {
      criterion: 'Log/Artifact Ingestion & Triage',
      expectations: 'Complete evidence preservation, accurate timeline & IOC extraction.',
      weight: 25,
    },
    {
      criterion: 'Detection Engineering Quality',
      expectations: 'High-fidelity SPL/KQL/Sigma/YARA rules with low false positives.',
      weight: 30,
    },
    {
      criterion: 'Containment & Hardening Depth',
      expectations: 'Practical NIST/CIS-aligned playbooks and root-cause remediation.',
      weight: 25,
    },
    {
      criterion: 'Incident Documentation & Clarity',
      expectations: 'Structured NIST SP 800-61 reporting and executive summary.',
      weight: 20,
    },
  ],
  'backend-node': [
    {
      criterion: 'API Architecture & Clean Code',
      expectations: 'Modular controllers/services, strict input validation & error handling.',
      weight: 25,
    },
    {
      criterion: 'Security, Auth & Data Integrity',
      expectations: 'Hardened JWT/RBAC, parameterized queries, idempotency & rate limits.',
      weight: 30,
    },
    {
      criterion: 'Performance, Caching & Scalability',
      expectations: 'Effective Redis/Queue/PubSub usage and measurable latency gains.',
      weight: 25,
    },
    {
      criterion: 'Testing, Docker & Documentation',
      expectations: 'Automated tests, Dockerfile/Compose, and OpenAPI/Postman docs.',
      weight: 20,
    },
  ],
  'backend-dotnet': [
    {
      criterion: 'Clean Architecture & SOLID Design',
      expectations: 'Proper layer separation, DI, CQRS/MediatR patterns & DTO mapping.',
      weight: 25,
    },
    {
      criterion: 'Data Consistency & Security',
      expectations: 'ACID transactions, EF Core optimization, Identity/Policy security.',
      weight: 30,
    },
    {
      criterion: 'Resilience, Caching & Observability',
      expectations: 'Redis/Hangfire/Outbox reliability, Serilog & OpenTelemetry.',
      weight: 25,
    },
    {
      criterion: 'Automated Testing & DevOps',
      expectations: 'xUnit/Testcontainers coverage, Swagger docs & Docker readiness.',
      weight: 20,
    },
  ],
  'software-testing': [
    {
      criterion: 'Test Strategy & Coverage Depth',
      expectations: 'Risk-based test plans, RTM mapping, positive/negative/edge cases.',
      weight: 25,
    },
    {
      criterion: 'Automation & Framework Architecture',
      expectations: 'Maintainable POM/API/k6 scripts, zero flaky waits, clean assertions.',
      weight: 30,
    },
    {
      criterion: 'Defect Reporting & Root Cause',
      expectations: 'High-signal bug reports with network logs, steps & severity/priority.',
      weight: 25,
    },
    {
      criterion: 'CI/CD Integration & Sign-Off Docs',
      expectations: 'Automated pipeline runs, Allure/HTML reports & Go/No-Go memo.',
      weight: 20,
    },
  ],
};

export const TASK_PDF_BRIEFS: Record<string, { objectives: string[]; steps: string[] }> = {
  'da-1': {
    objectives: [
      'Clean and join all 9 relational tables from the Olist Brazilian E-Commerce dataset.',
      'Compute monthly customer acquisition cohorts and 12-month retention heatmaps.',
      'Identify top-performing product categories by Customer Lifetime Value (LTV) and repeat rate.',
    ],
    steps: [
      'Download the Olist dataset from Kaggle and inspect primary/foreign keys across orders, customers, and items.',
      'Build a reproducible Python/Pandas or SQL ETL script to handle missing delivery dates and canceled orders.',
      'Group customers by first purchase month and calculate month-over-month cohort retention percentages.',
      'Compute category-level AOV, purchase frequency, and 12-month LTV metrics.',
      'Visualize the cohort heatmap and LTV breakdown, then draft 3 executive retention recommendations.',
    ],
  },
  'da-2': {
    objectives: [
      'Transform 100k+ clinical encounters from the UCI Diabetes dataset into a clean Star Schema.',
      'Engineer DAX measures for 30-day readmission rate, average length of stay, and lab intensity.',
      'Deliver an interactive 3-page Power BI clinical dashboard for hospital leadership.',
    ],
    steps: [
      'Ingest the UCI Diabetes 130-US Hospitals dataset and map ICD-9 diagnosis codes into clinical categories.',
      'Normalize missing values ("?") and build FactEncounters plus DimPatient, DimDiagnosis, and DimMedication tables.',
      'Write DAX measures for 30-day readmission %, emergency visit ratio, and medication change impact.',
      'Design 3 Power BI pages: Executive Overview, Clinical Drivers, and Patient Risk Cohort Drill-down.',
      'Publish screenshots/PBIX and summarize the top 3 operational levers to reduce readmissions.',
    ],
  },
  'da-3': {
    objectives: [
      'Analyze weekly sales across 45 Walmart stores factoring in holidays, CPI, and unemployment.',
      'Decompose trend and seasonal components to forecast next-quarter store demand.',
      'Define dynamic safety-stock and reorder thresholds to minimize stockouts.',
    ],
    steps: [
      'Load the Kaggle Walmart Store Sales dataset and validate date continuity across all 45 stores.',
      'Quantify sales lift during Super Bowl, Labor Day, Thanksgiving, and Christmas weeks.',
      'Perform time-series decomposition (trend, seasonality, residual) in Python or Excel.',
      'Generate store-level 12-week demand forecasts and evaluate accuracy using MAPE.',
      'Calculate reorder points per store tier and compile an executive supply-chain workbook.',
    ],
  },
  'da-4': {
    objectives: [
      'Segment IBM Telco subscribers by contract type, tenure, payment method, and monthly charges.',
      'Identify statistically significant churn drivers using SQL and Python hypothesis testing.',
      'Build a retention BI suite quantifying revenue-at-risk per customer segment.',
    ],
    steps: [
      'Import the IBM Telco Customer Churn dataset into SQL/Python and fix TotalCharges type conversions.',
      'Write SQL window queries to calculate churn rates across tenure buckets and service bundles.',
      'Run chi-square / t-test checks to confirm the strongest drivers of monthly churn.',
      'Build a Power BI dashboard highlighting high-value at-risk cohorts and monthly revenue leakage.',
      'Draft a targeted retention action plan (e.g., annual contract migration incentives).',
    ],
  },
  'da-5': {
    objectives: [
      'Conduct investigative EDA on 284,807 highly imbalanced credit card transactions (0.17% fraud).',
      'Compare temporal, amount, and PCA feature distributions between legitimate and fraudulent events.',
      'Formulate rule-based early-warning thresholds for the digital bank risk committee.',
    ],
    steps: [
      'Load the Kaggle Credit Card Fraud dataset and audit class imbalance and summary statistics.',
      'Analyze transaction timing (Time feature) and amount percentiles for fraud vs. non-fraud.',
      'Identify the top PCA components (V1-V28) showing maximum distribution separation via Seaborn plots.',
      'Design and backtest 5 interpretable rule-based anomaly thresholds measuring precision and recall.',
      'Compile a Risk Governance Summary Deck detailing alert volume vs. fraud capture trade-offs.',
    ],
  },
  'da-6': {
    objectives: [
      'Calculate SaaS Monthly Recurring Revenue (MRR), ARR, and Net Revenue Retention (NRR).',
      'Build a full MRR Waterfall separating New, Expansion, Contraction, and Churned revenue.',
      'Map the B2B SaaS trial-to-paid conversion funnel by region and customer segment.',
    ],
    steps: [
      'Ingest the AWS SaaS Sales dataset and standardize subscription dates, tiers, and discounts.',
      'Write SQL/Python logic to compute monthly New, Expansion, Contraction, and Churn MRR.',
      'Calculate Net Revenue Retention (NRR) and Gross Revenue Retention (GRR) per segment.',
      'Build an interactive CFO board dashboard featuring the MRR Waterfall and discount impact.',
      'Deliver a concise SaaS unit-economics memo with pricing and expansion recommendations.',
    ],
  },
  'da-7': {
    objectives: [
      'Process multi-million-row NYC TLC Parquet trip records efficiently using Polars/DuckDB.',
      'Map hourly and spatial demand hotspots across NYC taxi zones.',
      'Propose a data-backed dynamic surge-pricing and driver-allocation strategy.',
    ],
    steps: [
      'Download a full month of NYC TLC Yellow/Green Trip Parquet files and the Zone Lookup CSV.',
      'Use Polars or DuckDB to clean outlier fares, zero-distance trips, and invalid timestamps.',
      'Aggregate trip demand, average fare, and tip percentage by pickup zone and hour-of-day.',
      'Create interactive Plotly spatial/temporal demand heatmaps for peak commute and weekend windows.',
      'Document a driver-allocation and surge-multiplier proposal for operations leadership.',
    ],
  },
  'da-8': {
    objectives: [
      'Automate macroeconomic data ingestion directly from the World Bank REST API.',
      'Benchmark GDP growth, inflation, and FDI inflows across 10 emerging markets over 15 years.',
      'Generate an automated boardroom-ready executive briefing and Power BI model.',
    ],
    steps: [
      'Query the World Bank Open Data API via Python for 10 countries and 4 key macroeconomic indicators.',
      'Clean, pivot, and store the normalized time-series into a structured CSV/SQLite store.',
      'Compute 5-year CAGR, volatility indices, and cross-country correlation matrices.',
      'Build an executive dashboard with country comparison slicers and automated refresh logic.',
      'Export a polished PDF Boardroom Briefing highlighting top 3 investment-grade markets.',
    ],
  },
  'ml-1': {
    objectives: [
      'Build a leak-free Scikit-Learn + XGBoost churn prediction pipeline with ColumnTransformer.',
      'Optimize hyperparameters with stratified K-Fold cross-validation maximizing ROC-AUC.',
      'Serve real-time churn predictions via a containerized FastAPI microservice.',
    ],
    steps: [
      'Load the Telco Churn dataset, perform stratified train/test split, and handle TotalCharges nulls.',
      'Construct a Scikit-Learn Pipeline combining OneHotEncoder, StandardScaler, and XGBClassifier.',
      'Tune hyperparameters with Optuna/GridSearchCV and log ROC-AUC, Precision-Recall, and F1.',
      'Serialize the trained pipeline with joblib and wrap it in a Pydantic-validated FastAPI endpoint.',
      'Containerize with Docker and verify live JSON predictions via Swagger UI / curl.',
    ],
  },
  'ml-2': {
    objectives: [
      'Engineer financial risk ratios across multi-table Home Credit loan histories.',
      'Train a LightGBM default-risk classifier handling severe class imbalance.',
      'Generate transparent SHAP global and per-applicant reason codes via API.',
    ],
    steps: [
      'Ingest Home Credit application and bureau tables and engineer debt-to-income & credit utilization features.',
      'Train a LightGBM model with class weights / focal tuning and evaluate AUC on stratified folds.',
      'Compute SHAP TreeExplainer values to produce global summary plots and local force plots.',
      'Map top negative SHAP contributors into human-readable loan rejection reason codes.',
      'Expose a /score FastAPI endpoint returning default probability plus top 3 SHAP explanations.',
    ],
  },
  'ml-3': {
    objectives: [
      'Train a PyTorch transfer-learning classifier (ResNet50/EfficientNet) on Chest X-Ray images.',
      'Handle class imbalance with medical-safe augmentations and weighted loss.',
      'Implement Grad-CAM visual heatmaps so radiologists can inspect model attention regions.',
    ],
    steps: [
      'Organize the Kaggle Chest X-Ray dataset into train/val/test loaders with normalization and augmentations.',
      'Fine-tune a pretrained ResNet50 or EfficientNet-B0 backbone in PyTorch with learning-rate scheduling.',
      'Evaluate Sensitivity, Specificity, Precision, and ROC-AUC on the held-out clinical test set.',
      'Implement Grad-CAM hooks on the final convolutional layer and overlay heatmaps on test X-Rays.',
      'Compile a clinical validation report including confusion matrix and failure-case visual analysis.',
    ],
  },
  'ml-4': {
    objectives: [
      'Fine-tune a multilingual Transformer (XLM-RoBERTa or AraBERT) for sentiment & intent classification.',
      'Benchmark Macro-F1 and per-class recall on mixed Arabic/English customer feedback.',
      'Deploy an interactive Gradio demo for real-time text inference.',
    ],
    steps: [
      'Select an Arabic/English review dataset from Hugging Face Datasets and clean noisy text.',
      'Tokenize inputs and fine-tune XLM-RoBERTa/AraBERT using Hugging Face Trainer API.',
      'Evaluate Macro-F1, confusion matrix, and latency per inference on test samples.',
      'Export model weights and build a clean Gradio web interface showing confidence scores.',
      'Document tokenization choices, training curves, and edge-case error analysis in README.',
    ],
  },
  'ml-5': {
    objectives: [
      'Engineer lag, rolling-window, and calendar features for multi-store retail demand.',
      'Benchmark Prophet against LightGBM using strict TimeSeriesSplit validation.',
      'Expose a multi-horizon forecasting endpoint returning 30-day predictions.',
    ],
    steps: [
      'Load the Kaggle Store Item Demand dataset and inspect store-item seasonality and trends.',
      'Create leak-free lag (7, 14, 28 days) and rolling mean/std features plus holiday flags.',
      'Validate both Prophet and LightGBM across expanding TimeSeriesSplit folds using SMAPE.',
      'Compare model accuracy, training speed, and residual plots across top-selling SKUs.',
      'Build a FastAPI /forecast endpoint returning 30-day item-level demand intervals.',
    ],
  },
  'ml-6': {
    objectives: [
      'Build a Retrieval-Augmented Generation (RAG) pipeline over technical ArXiv papers.',
      'Index semantic embeddings in FAISS/Chroma with metadata filtering and chunk overlap.',
      'Enforce grounded answers with inline source citations and hallucination guardrails.',
    ],
    steps: [
      'Collect 20+ technical PDFs/abstracts from ArXiv/Hugging Face and parse clean text with metadata.',
      'Implement recursive text chunking (500-800 tokens with overlap) and generate dense embeddings.',
      'Store vectors in FAISS or ChromaDB and implement top-K + MMR/reranker retrieval.',
      'Construct a strict system prompt requiring inline [Source: Title, Page] citations or "Not found".',
      'Deploy a Streamlit Q&A interface displaying retrieved context chunks alongside the final answer.',
    ],
  },
  'ml-7': {
    objectives: [
      'Extract multivariate degradation features from NASA Turbofan IoT sensor streams.',
      'Build an Isolation Forest / LSTM Autoencoder to detect early anomalies and predict RUL.',
      'Visualize engine health scores and maintenance alert thresholds on a live dashboard.',
    ],
    steps: [
      'Load the NASA CMAPSS Turbofan dataset and drop constant/zero-variance sensors.',
      'Compute Remaining Useful Life (RUL) labels and rolling sensor trend features per engine cycle.',
      'Train an anomaly detector (Isolation Forest or LSTM Autoencoder) and an RUL regressor.',
      'Evaluate RMSE and early-warning lead time before engine failure across test units.',
      'Build an interactive Plotly dashboard plotting real-time engine health degradation curves.',
    ],
  },
  'ml-8': {
    objectives: [
      'Track ML experiments, parameters, and versioned models in MLflow Model Registry.',
      'Package a production FastAPI inference service with Docker and Prometheus metrics.',
      'Automate data-drift and target-drift detection using Evidently AI reports.',
    ],
    steps: [
      'Train a baseline and tuned classifier on the UCI Adult Income dataset while logging runs to MLflow.',
      'Promote the winning model to Production in the MLflow Registry and load it dynamically.',
      'Build a Dockerized FastAPI service exposing /predict, /health, and /metrics.',
      'Simulate production covariate shift and generate an HTML drift report via Evidently AI.',
      'Document the full MLOps lifecycle, CI trigger rules, and rollback strategy.',
    ],
  },
  'red-1': {
    objectives: [
      'Map an authorized target external attack surface using passive and active OSINT.',
      'Correlate subdomains, TLS certificates, DNS records, and Shodan exposed services.',
      'Deliver a prioritized Attack Surface Reduction report for security leadership.',
    ],
    steps: [
      'Define authorized scope and run passive subdomain enumeration via OWASP Amass and crt.sh.',
      'Query Shodan/Censys for exposed ports, banners, SSL certificates, and outdated services.',
      'Perform targeted Nmap service/version scans on verified in-scope hosts.',
      'Build a structured Asset & Exposure Matrix categorizing critical vs. informational findings.',
      'Author an Attack Surface Reduction report with concrete firewall and DNS hardening steps.',
    ],
  },
  'red-2': {
    objectives: [
      'Execute a structured black-box web pentest against OWASP Juice Shop.',
      'Exploit at least 10 distinct OWASP Top 10 vulnerabilities with reproducible Burp PoCs.',
      'Provide secure code-level remediation patches for developers.',
    ],
    steps: [
      'Deploy OWASP Juice Shop locally and configure Burp Suite proxy for full traffic interception.',
      'Enumerate endpoints, APIs, hidden routes, and client-side JS bundles.',
      'Exploit SQL Injection, Broken Access Control, XSS, IDOR, and JWT/Auth flaws.',
      'Capture clean HTTP request/response pairs and screenshots as reproducible PoCs.',
      'Deliver a developer-focused remediation guide showing exact vulnerable vs. patched code.',
    ],
  },
  'red-3': {
    objectives: [
      'Enumerate an authorized Active Directory lab to map users, groups, ACLs, and trusts.',
      'Identify shortest attack paths to Domain Admin using BloodHound.',
      'Execute Kerberoasting / Pass-the-Hash and document AD tiering defenses.',
    ],
    steps: [
      'Run SharpHound/BloodHound.py in an authorized HTB/local AD lab to collect domain graph data.',
      'Analyze BloodHound paths for Kerberoastable SPNs, AS-REP Roasting, and GenericAll ACL abuse.',
      'Request service tickets using Impacket (GetUserSPNs.py) and crack offline with Hashcat.',
      'Document lateral movement and Domain Admin escalation steps with sanitized evidence.',
      'Write an AD Hardening Guide covering gMSA, Protected Users, and Tier-0 isolation.',
    ],
  },
  'red-4': {
    objectives: [
      'Audit OWASP crAPI against the OWASP API Security Top 10 (2023).',
      'Exploit BOLA/IDOR, Excessive Data Exposure, Mass Assignment, and JWT weaknesses.',
      'Deliver a reproducible Postman exploit collection and API gateway fixes.',
    ],
    steps: [
      'Spin up OWASP crAPI via Docker Compose and map all REST endpoints in Postman/Burp.',
      'Test object-level authorization (BOLA) across user profiles, vehicles, and orders.',
      'Audit JWT signing algorithms, password reset tokens, and SSRF/NoSQLi vectors.',
      'Export a clean Postman collection demonstrating each vulnerability cleanly.',
      'Provide API Gateway and backend authorization middleware fixes for every finding.',
    ],
  },
  'red-5': {
    objectives: [
      'Escalate from low-privilege shell to Root/SYSTEM on Linux and Windows lab hosts.',
      'Identify SUID binaries, writable cron jobs, kernel/service misconfigurations, and GTFOBins.',
      'Produce a repeatable Host Hardening Checklist for sysadmins.',
    ],
    steps: [
      'Run LinPEAS (Linux) and WinPEAS (Windows) inside authorized VulnHub/HTB lab machines.',
      'Analyze SUID/SGID binaries, sudoers rules, and cron permissions against GTFOBins.',
      'Audit Windows unquoted service paths, weak service permissions, and SeImpersonatePrivilege.',
      'Execute and document at least 3 distinct privilege escalation paths with full logs.',
      'Compile a prioritized OS Hardening Checklist to eliminate every abused vector.',
    ],
  },
  'red-6': {
    objectives: [
      'Architect an authorized phishing resilience simulation aligned with MITRE ATT&CK TA0001.',
      'Configure realistic landing templates, tracking metrics, and SPF/DKIM/DMARC audits.',
      'Deliver an executive Security Awareness Playbook based on simulation KPIs.',
    ],
    steps: [
      'Deploy GoPhish in an isolated lab and design 2 realistic corporate phishing scenarios.',
      'Map email delivery, link clicks, and credential submission stages to MITRE ATT&CK.',
      'Audit domain SPF, DKIM, and DMARC policies to identify spoofing weaknesses.',
      'Compute simulated click-rate, report-rate, and department risk scores.',
      'Produce an Employee Security Awareness & Email Gateway Hardening Playbook.',
    ],
  },
  'red-7': {
    objectives: [
      'Bypass a segmented DMZ firewall to reach internal corporate subnets.',
      'Establish stable multi-hop SOCKS/TUN tunnels using Ligolo-ng or Chisel.',
      'Document network segmentation gaps and Zero-Trust remediation controls.',
    ],
    steps: [
      'Compromise the initial DMZ foothold in an authorized multi-subnet lab (e.g., TryHackMe).',
      'Enumerate dual-homed network interfaces and internal routing tables.',
      'Deploy Ligolo-ng or Chisel to establish a clean layer-3/SOCKS pivot into the internal subnet.',
      'Perform internal service discovery and validate lateral movement across segmented hosts.',
      'Draw a multi-hop network pivot diagram and write a Zero-Trust segmentation guide.',
    ],
  },
  'red-8': {
    objectives: [
      'Author a CISO-ready penetration test report adhering to PTES standards.',
      'Score all technical findings using official CVSS v3.1 vectors and NVD references.',
      'Build a prioritized 30/60/90-day remediation roadmap with SLA targets.',
    ],
    steps: [
      'Consolidate findings from prior assessments into a standardized PTES report template.',
      'Write a crisp 1-page non-technical Executive Summary focused on business risk.',
      'Calculate exact CVSS v3.1 base scores and link relevant CWE/CVE entries from NIST NVD.',
      'Include reproducible PoCs, affected assets, and step-by-step remediation per finding.',
      'Deliver a 30/60/90-day remediation matrix ready for boardroom sign-off.',
    ],
  },
  'blue-1': {
    objectives: [
      'Ingest Splunk Attack Data / CIC-IDS2017 logs into Splunk or ELK Stack.',
      'Engineer 5 high-fidelity SPL/KQL correlation rules for brute-force, lateral movement & exfil.',
      'Tune alert thresholds to minimize SOC analyst false positives.',
    ],
    steps: [
      'Deploy Splunk/ELK locally and ingest Sysmon + Windows Security + Network attack logs.',
      'Normalize fields (source IP, user, process, parent process) using CIM/ECS schemas.',
      'Write 5 correlation queries detecting credential stuffing, PsExec, and encoded PowerShell.',
      'Build a real-time SOC Alert Overview dashboard with severity counters and top hosts.',
      'Document false-positive tuning exceptions and alert triage steps for Tier-1 analysts.',
    ],
  },
  'blue-2': {
    objectives: [
      'Investigate real malware PCAP captures from Malware-Traffic-Analysis.net.',
      'Extract infected host details, dropped payloads, and C2 domains/IPs.',
      'Reconstruct a chronological network intrusion timeline for incident response.',
    ],
    steps: [
      'Download an active infection PCAP from Malware-Traffic-Analysis.net into an isolated VM.',
      'Filter HTTP, DNS, TLS SNI, and SMB traffic in Wireshark and Zeek to spot anomalies.',
      'Extract suspicious binaries/scripts safely and compute SHA-256 hashes.',
      'Compile a structured IOC table (IPs, domains, JA3 hashes, User-Agents, file hashes).',
      'Write a chronological forensic investigation report detailing initial infection to C2 beacon.',
    ],
  },
  'blue-3': {
    objectives: [
      'Author 4 custom Sigma YAML detection rules for evasion and credential-dumping TTPs.',
      'Map detection coverage onto a MITRE ATT&CK Navigator JSON layer.',
      'Execute a structured hypothesis-driven threat hunting report.',
    ],
    steps: [
      'Select 4 high-priority MITRE ATT&CK techniques (e.g., T1003 LSASS Dump, T1059.001 PowerShell).',
      'Write valid Sigma YAML rules with clear logsource, detection logic, and false-positive notes.',
      'Convert Sigma rules to SPL/KQL using sigma-cli and validate syntax.',
      'Generate a MITRE ATT&CK Navigator heatmap showing covered vs. gap techniques.',
      'Author a Threat Hunting Hypothesis Report detailing hunt queries and expected telemetry.',
    ],
  },
  'blue-4': {
    objectives: [
      'Perform forensic triage on a suspicious executive phishing email header.',
      'Verify SPF, DKIM, DMARC alignment and trace originating SMTP relays.',
      'Write a custom YARA rule for static payload triage using MalwareBazaar samples.',
    ],
    steps: [
      'Inspect raw .eml headers to verify Return-Path, Received hops, SPF, DKIM, and DMARC.',
      'Defang and enrich extracted URLs/IPs/hashes against VirusTotal and Abuse.ch.',
      'Analyze static strings and PE headers of a MalwareBazaar sample in an isolated sandbox.',
      'Author a custom YARA rule matching unique byte sequences/strings with zero false positives.',
      'Create a SOC containment ticket with email gateway blocklists and user-notification steps.',
    ],
  },
  'blue-5': {
    objectives: [
      'Design an endpoint DFIR artifact collection checklist using Velociraptor/Sysmon.',
      'Build a step-by-step Ransomware Incident Response Playbook.',
      'Define clear RACI escalation, isolation, and executive communication matrices.',
    ],
    steps: [
      'Study a real ransomware intrusion case from The DFIR Report to map attacker dwell time.',
      'Define critical volatile/non-volatile artifacts (Prefetch, Amcache, Event Logs, MFT).',
      'Draft a 6-phase Ransomware IR Playbook (Prep, Detection, Containment, Eradication, Recovery, Lessons).',
      'Specify automated host isolation and credential-revocation commands for SOC responders.',
      'Deliver an Escalation & Communication Matrix for Legal, IT, and Executive teams.',
    ],
  },
  'blue-6': {
    objectives: [
      'Audit a cloud account architecture against official CIS Security Benchmarks.',
      'Remediate wildcard IAM policies, public storage buckets, and missing CloudTrail logs.',
      'Deliver least-privilege IAM policy JSONs and an automated hardening script.',
    ],
    steps: [
      'Review CIS AWS/Azure Foundations Benchmark controls for IAM, Logging, and Storage.',
      'Identify critical misconfigurations (root MFA missing, *:* IAM policies, unencrypted buckets).',
      'Rewrite overly permissive IAM policies into strict least-privilege JSON documents.',
      'Create an automated Python/CLI audit script checking bucket ACLs and logging status.',
      'Compile a Cloud Security Posture Gap Assessment with before/after risk ratings.',
    ],
  },
  'blue-7': {
    objectives: [
      'Build a Python pipeline ingesting the live CISA Known Exploited Vulnerabilities (KEV) JSON.',
      'Cross-reference enterprise asset inventories to prioritize actively exploited CVEs.',
      'Establish risk-based patching SLAs and an executive vulnerability trend report.',
    ],
    steps: [
      'Fetch the official CISA KEV JSON feed via Python and parse CVE IDs, vendors, and due dates.',
      'Create a realistic mock enterprise asset inventory (OS, web servers, libraries, criticality).',
      'Cross-match assets against CISA KEV and NVD CVSS scores to compute priority tiers.',
      'Define remediation SLAs (Critical KEV: 48h, High: 7d, Medium: 30d).',
      'Generate an automated CSV/HTML Executive Vulnerability Dashboard.',
    ],
  },
  'blue-8': {
    objectives: [
      'Produce a formal NIST SP 800-61 Rev. 2 Post-Incident Root Cause Analysis (RCA).',
      'Quantify initial access vector, Mean Time to Detect (MTTD), and Mean Time to Contain (MTTC).',
      'Present permanent architectural controls for executive sign-off.',
    ],
    steps: [
      'Synthesize technical forensic findings into the official NIST SP 800-61 incident lifecycle format.',
      'Calculate MTTD, MTTC, dwell time, and total business impact metrics.',
      'Perform a 5-Whys Root Cause Analysis identifying both technical and process failures.',
      'Map permanent preventive and detective controls to close every identified gap.',
      'Export a polished Executive Post-Incident Sign-Off Memo.',
    ],
  },
  'node-1': {
    objectives: [
      'Build a hardened Multi-Tenant Auth & RBAC REST API in Node.js/Express/TypeScript.',
      'Implement JWT Access + Refresh token rotation with reuse detection and bcrypt hashing.',
      'Enforce Role-Based Access Control (RBAC) middleware with automated security tests.',
    ],
    steps: [
      'Initialize a clean Node.js + Express + PostgreSQL/Prisma project with Zod validation.',
      'Implement /register, /login, /refresh, and /logout with HttpOnly refresh cookies.',
      'Add refresh-token rotation and revocation table to block stolen-token replay attacks.',
      'Build reusable requireRole([Admin, Manager]) middleware and rate limiting.',
      'Write integration tests and export a complete Postman collection.',
    ],
  },
  'node-2': {
    objectives: [
      'Engineer a high-throughput E-Commerce REST API with pagination, filtering & sorting.',
      'Implement Redis cache-aside for hot product queries with automatic invalidation on writes.',
      'Benchmark P95 latency improvements before and after Redis caching.',
    ],
    steps: [
      'Model Products, Categories, Carts, and Orders in PostgreSQL/MongoDB.',
      'Build cursor/offset pagination, multi-facet filtering, and full-text search endpoints.',
      'Integrate Redis cache-aside with TTL and cache-busting hooks on product updates.',
      'Add Express rate-limiting and helmet security headers.',
      'Run an autocannon/k6 benchmark comparing uncached vs. Redis-cached P95 response times.',
    ],
  },
  'node-3': {
    objectives: [
      'Build a real-time WebSocket chat & presence engine using Socket.IO v4.',
      'Authenticate WebSocket handshakes with JWT and persist message history.',
      'Enable horizontal scaling across multiple Node instances via Redis Pub/Sub adapter.',
    ],
    steps: [
      'Set up Express + Socket.IO v4 server with JWT verification inside io.use() middleware.',
      'Implement room joining, typing indicators, read receipts, and online-user presence sets.',
      'Persist chat messages asynchronously to the database with pagination for history loading.',
      'Attach @socket.io/redis-adapter to sync events across 2+ local server instances.',
      'Test multi-client real-time messaging and document the event contract.',
    ],
  },
  'node-4': {
    objectives: [
      'Decouple heavy order processing from HTTP responses using BullMQ/RabbitMQ.',
      'Implement resilient background workers with exponential backoff retries and Dead-Letter Queues.',
      'Expose a queue health & metrics monitoring endpoint.',
    ],
    steps: [
      'Create an Order API that immediately returns 202 Accepted after enqueueing a job.',
      'Build dedicated worker processes for PDF invoice generation and email dispatch.',
      'Configure exponential backoff retries (e.g., 3 attempts) and route failed jobs to a DLQ.',
      'Ensure worker idempotency so retried jobs never duplicate invoices or charges.',
      'Add a /queue/health endpoint reporting active, waiting, completed, and failed counts.',
    ],
  },
  'node-5': {
    objectives: [
      'Integrate Stripe Payment Intents / Checkout in test mode with clean API endpoints.',
      'Verify cryptographic Stripe webhook signatures (stripe-signature) before updating orders.',
      'Guarantee idempotent payment processing and maintain an audit-ready transaction ledger.',
    ],
    steps: [
      'Create a Stripe Checkout/PaymentIntent endpoint calculating totals strictly server-side.',
      'Implement a raw-body /webhooks/stripe route verifying stripe.webhooks.constructEvent.',
      'Store processed Stripe event.id values to guarantee strict webhook idempotency.',
      'Record every state transition (pending, succeeded, refunded) in an immutable ledger table.',
      'Test end-to-end flows locally using the Stripe CLI (stripe trigger payment_intent.succeeded).',
    ],
  },
  'node-6': {
    objectives: [
      'Design a strongly-typed Apollo GraphQL API for nested analytics/social entities.',
      'Eliminate the N+1 database query problem using Facebook DataLoader batching.',
      'Enforce query depth and complexity limits to prevent DoS attacks.',
    ],
    steps: [
      'Define GraphQL SDL types, queries, mutations, and pagination connections.',
      'Implement resolvers backed by PostgreSQL/MongoDB and log raw SQL queries to spot N+1.',
      'Introduce per-request DataLoader instances to batch and cache nested entity lookups.',
      'Add graphql-depth-limit and query complexity validation plugins.',
      'Benchmark query count before/after DataLoader and document example queries.',
    ],
  },
  'node-7': {
    objectives: [
      'Build a secure direct-to-S3/MinIO file upload pipeline using pre-signed URLs.',
      'Validate MIME types, file extensions, and per-user storage quotas server-side.',
      'Run a local MinIO Docker stack for zero-cost S3-compatible testing.',
    ],
    steps: [
      'Spin up MinIO via Docker Compose and configure @aws-sdk/client-s3 in Node.js.',
      'Create /uploads/presign verifying user auth, allowed MIME types, and max file size.',
      'Return short-lived (60s) pre-signed PUT URLs so large files bypass the Node.js server.',
      'Implement a /uploads/confirm callback updating file metadata and user quota usage.',
      'Document the client-to-S3 upload flow and virus-scan hook architecture.',
    ],
  },
  'node-8': {
    objectives: [
      'Package a Node.js microservice in a lean multi-stage Alpine Docker image.',
      'Instrument structured JSON logging (Pino) and OpenTelemetry distributed tracing.',
      'Automate linting, Jest/Supertest integration tests, and builds in GitHub Actions.',
    ],
    steps: [
      'Write a multi-stage Dockerfile (builder + non-root production runner) and docker-compose.yml.',
      'Integrate Pino structured logging with correlation request IDs across all routes.',
      'Add OpenTelemetry SDK instrumentation exporting traces to Jaeger/console.',
      'Write a Jest + Supertest integration test suite covering happy and error paths.',
      'Configure .github/workflows/ci.yml to run lint, tests, and Docker build on every PR.',
    ],
  },
  'net-1': {
    objectives: [
      'Architect an ASP.NET Core 8 Web API using 4-layer Clean Architecture.',
      'Implement ASP.NET Identity with JWT Access + Refresh token rotation and Policy Auth.',
      'Document all endpoints with Swagger OAuth2/Bearer security definitions.',
    ],
    steps: [
      'Create Domain, Application, Infrastructure, and API projects with strict dependency rules.',
      'Configure EF Core + ASP.NET Core Identity with strong password and lockout policies.',
      'Implement JWT generation, refresh-token rotation, and policy-based authorization attributes.',
      'Add global exception handling returning RFC 7807 ProblemDetails.',
      'Configure Swagger UI with Bearer token input and verify all auth flows.',
    ],
  },
  'net-2': {
    objectives: [
      'Design a banking-grade Double-Entry Ledger schema in SQL Server / EF Core.',
      'Execute atomic fund transfers with Serializable transactions and optimistic concurrency.',
      'Verify zero balance drift under parallel concurrent transfer load.',
    ],
    steps: [
      'Model Accounts, JournalEntries, and LedgerLines enforcing balanced debits and credits.',
      'Add RowVersion concurrency tokens on Account balances to prevent lost updates.',
      'Implement an atomic TransferFundsAsync service inside a database transaction.',
      'Prevent negative balances and enforce idempotency keys on every transfer request.',
      'Write a multi-threaded concurrency test proving exact ledger integrity under load.',
    ],
  },
  'net-3': {
    objectives: [
      'Implement CQRS separating Dapper read queries from EF Core transactional writes.',
      'Wire MediatR commands/queries with a FluentValidation pipeline behavior.',
      'Optimize high-volume catalog queries with projections and proper SQL indexes.',
    ],
    steps: [
      'Define Command and Query records with dedicated MediatR handlers in the Application layer.',
      'Use EF Core for write commands and raw Dapper SQL for fast read-only catalog queries.',
      'Register a generic ValidationBehavior<TRequest, TResponse> using FluentValidation.',
      'Map validation errors cleanly into 400 Bad Request ProblemDetails responses.',
      'Benchmark Dapper read latency against tracked EF Core queries.',
    ],
  },
  'net-4': {
    objectives: [
      'Build a real-time order & telemetry push hub using ASP.NET Core SignalR.',
      'Secure WebSocket connections with JWT Bearer tokens and group-based authorization.',
      'Configure Redis backplane readiness for multi-server scale-out.',
    ],
    steps: [
      'Create a strongly-typed NotificationHub with OnConnectedAsync group assignment.',
      'Configure JWT authentication for SignalR query-string tokens on WebSocket upgrade.',
      'Broadcast real-time order status updates to specific users and admin groups.',
      'Wire AddStackExchangeRedis backplane configuration for horizontal scaling.',
      'Build a lightweight HTML/JS test client demonstrating live bidirectional events.',
    ],
  },
  'net-5': {
    objectives: [
      'Accelerate hot API endpoints using IDistributedCache backed by Redis.',
      'Offload heavy recurring and fire-and-forget jobs to Hangfire.',
      'Secure the Hangfire Dashboard with custom Admin authorization filters.',
    ],
    steps: [
      'Connect ASP.NET Core to Redis via AddStackExchangeRedisCache and wrap a caching service.',
      'Implement cache-aside with explicit invalidation on write operations.',
      'Install Hangfire with SQL/Redis storage and schedule a recurring monthly invoice job.',
      'Enqueue fire-and-forget email notification jobs with automatic retry attributes.',
      'Protect /hangfire using a custom IDashboardAuthorizationFilter.',
    ],
  },
  'net-6': {
    objectives: [
      'Build a dual-protocol gRPC + REST healthcare appointment microservice.',
      'Align patient and appointment payloads with HL7 FHIR resource conventions.',
      'Enforce API versioning, rate limiting, and PHI access audit logging.',
    ],
    steps: [
      'Define .proto service contracts for Patient and Appointment CRUD operations.',
      'Implement the gRPC service in ASP.NET Core alongside REST JSON transcoding/controllers.',
      'Add an EF Core interceptor logging every PHI read/write with user ID and timestamp.',
      'Configure .NET 8 built-in Rate Limiting (AddRateLimiter) and API versioning.',
      'Test gRPC calls via Postman/grpcurl and verify audit logs in the database.',
    ],
  },
  'net-7': {
    objectives: [
      'Implement the Transactional Outbox Pattern for guaranteed event publishing.',
      'Process Stripe .NET SDK webhooks idempotently with cryptographic signature checks.',
      'Reconcile payment ledger states automatically via a background dispatcher.',
    ],
    steps: [
      'Add an OutboxMessages table written inside the same DB transaction as order updates.',
      'Build an IHostedService background worker polling and dispatching pending outbox events.',
      'Integrate Stripe.net webhook verification (EventUtility.ConstructEvent).',
      'Deduplicate incoming webhook events using a unique StripeEventId index.',
      'Simulate downstream broker downtime and verify zero lost events upon recovery.',
    ],
  },
  'net-8': {
    objectives: [
      'Build a production-grade xUnit + Testcontainers integration test suite.',
      'Instrument Serilog structured logging and OpenTelemetry traces/metrics.',
      'Containerize with multi-stage Docker and /health/ready & /health/live probes.',
    ],
    steps: [
      'Write unit tests (xUnit + Moq) for domain logic and Testcontainers tests for real SQL/Redis.',
      'Configure Serilog with JSON console formatting and correlation ID enrichment.',
      'Add OpenTelemetry tracing for ASP.NET Core, HttpClient, and EF Core.',
      'Expose Kubernetes-ready /health/live and /health/ready endpoints.',
      'Create a multi-stage Dockerfile and verify all tests pass in CI.',
    ],
  },
  'qa-1': {
    objectives: [
      'Author a complete IEEE 829 Master Test Plan for an e-commerce checkout release.',
      'Build a Requirements Traceability Matrix (RTM) mapping features to test cases.',
      'Design 35+ structured manual test cases covering positive, negative, and boundary paths.',
    ],
    steps: [
      'Analyze DemoQA / e-commerce checkout requirements and define in-scope vs. out-of-scope areas.',
      'Write an IEEE 829 Master Test Plan detailing entry/exit criteria, risks, and environments.',
      'Construct a Requirements Traceability Matrix (RTM) ensuring 100% requirement coverage.',
      'Author 35+ test cases using equivalence partitioning and boundary value analysis.',
      'Review and package the QA documentation suite ready for stakeholder sign-off.',
    ],
  },
  'qa-2': {
    objectives: [
      'Architect a scalable Playwright + TypeScript Page Object Model (POM) E2E framework.',
      'Automate 15+ parallel regression specs covering auth, cart, and checkout on SauceDemo.',
      'Capture automatic Playwright traces, videos, and screenshots on test failures.',
    ],
    steps: [
      'Initialize Playwright with TypeScript and structure pages/, tests/, and fixtures/.',
      'Implement clean Page Object classes with resilient getByRole / data-testid locators.',
      'Write 15+ independent specs covering login, sorting, cart state, and checkout edge cases.',
      'Enable parallel workers and configure trace: "on-first-retry" and HTML reporting.',
      'Run the full suite headless across Chromium/Firefox and attach the HTML report.',
    ],
  },
  'qa-3': {
    objectives: [
      'Automate full CRUD and negative auth API tests against Restful-Booker.',
      'Validate strict JSON Schema contracts and response latency SLAs in Postman.',
      'Execute the suite via Newman CLI generating shareable HTML reports.',
    ],
    steps: [
      'Map Restful-Booker endpoints (Auth, Create, Get, Update, PartialUpdate, Delete).',
      'Chain dynamic variables (token, bookingid) across requests in a Postman collection.',
      'Write JavaScript test assertions for status codes, JSON Schema validation, and <500ms SLA.',
      'Add negative security tests (missing token, invalid ID, malformed payload).',
      'Run via newman run with htmlextra reporter and commit collection + report.',
    ],
  },
  'qa-4': {
    objectives: [
      'Engineer k6 load, stress, and spike performance test scripts.',
      'Simulate 1,000+ virtual users against test.k6.io with strict P95/error-rate thresholds.',
      'Produce a Performance Capacity & Bottleneck Recommendation Report.',
    ],
    steps: [
      'Install k6 and design 3 test profiles: Average Load, Stress Ramp-Up, and Sudden Spike.',
      'Define pass/fail SLA thresholds (http_req_duration: p(95)<400, http_req_failed<0.01).',
      'Execute each profile and export summary JSON/HTML metrics.',
      'Analyze throughput (RPS), P95/P99 latency degradation, and error inflection points.',
      'Write a Performance Engineering Report recommending caching/scaling thresholds.',
    ],
  },
  'qa-5': {
    objectives: [
      'Verify cross-browser UI compatibility across Chromium, WebKit, and Firefox.',
      'Validate responsive mobile viewports and touch target ergonomics.',
      'Conduct a WCAG 2.1 AA accessibility audit using Lighthouse and Axe-core.',
    ],
    steps: [
      'Configure Playwright projects for Desktop Chrome, Safari (WebKit), Firefox, and iPhone/Pixel.',
      'Run automated layout checks verifying zero horizontal overflow and visible CTAs.',
      'Integrate @axe-core/playwright to scan pages for WCAG 2.1 color contrast & ARIA violations.',
      'Run Google Lighthouse audits for Performance, Accessibility, and Best Practices.',
      'Compile a Cross-Browser & Accessibility Defect Matrix with severity rankings.',
    ],
  },
  'qa-6': {
    objectives: [
      'Validate relational database integrity during a simulated schema migration.',
      'Write SQL reconciliation queries detecting orphan rows, duplicates, and null violations.',
      'Deliver a formal Database Migration QA Sign-Off Report.',
    ],
    steps: [
      'Load the Chinook Sample Database into SQLite/PostgreSQL and inspect foreign keys.',
      'Write SQL audit queries checking row counts, primary-key uniqueness, and referential integrity.',
      'Simulate a schema migration (e.g., splitting customer address columns) and run before/after diffs.',
      'Verify aggregate financial totals (SUM of invoice totals) match 100% post-migration.',
      'Compile all SQL validation scripts and results into a Migration QA Sign-Off Report.',
    ],
  },
  'qa-7': {
    objectives: [
      'Integrate Playwright UI and Newman API suites into a GitHub Actions CI pipeline.',
      'Generate and publish interactive Allure HTML test reports on every run.',
      'Configure automated pass/fail PR status checks and artifact retention.',
    ],
    steps: [
      'Add allure-playwright reporter to your test framework and verify local report generation.',
      'Create .github/workflows/qa-pipeline.yml triggered on push and pull_request.',
      'Run API tests and UI tests in parallel CI jobs with browser caching.',
      'Generate the Allure HTML report and upload it as a build artifact / GitHub Pages site.',
      'Document the Continuous Testing workflow and failure-triage process.',
    ],
  },
  'qa-8': {
    objectives: [
      'Execute time-boxed exploratory testing charters on a live web application.',
      'Author 10+ high-signal bug reports with network HAR logs, console errors, and severity.',
      'Deliver a formal Production Go/No-Go Release Sign-Off Memo.',
    ],
    steps: [
      'Define 4 focused 45-minute exploratory testing charters (Auth, Forms, Edge Inputs, State).',
      'Inspect Chrome DevTools Network/Console tabs to capture exact root-cause evidence.',
      'Document 10+ defects with crisp Steps to Reproduce, Expected vs. Actual, and Severity/Priority.',
      'Compute defect density and open-blocker metrics following DefectDojo/Jira workflows.',
      'Author a clear Executive Go/No-Go Release Sign-Off Memo justifying the final decision.',
    ],
  },
};

export function getTaskBrief(task: TaskItem, track?: Track): TaskBrief {
  const defaults = TASK_PDF_BRIEFS[task.id];
  const objectives =
    Array.isArray(task.objectives) && task.objectives.length > 0
      ? task.objectives
      : defaults?.objectives || [
          `Analyze the business problem and inspect the real-world dataset (${task.dataSourceName}).`,
          `Architect and implement a production-ready solution using ${(task.techStack || []).join(', ')}.`,
          'Validate quality, edge cases, and document all findings for portfolio presentation.',
        ];
  const steps =
    Array.isArray(task.steps) && task.steps.length > 0
      ? task.steps
      : defaults?.steps || [
          `Review the company scenario and download or connect to ${task.dataSourceName}.`,
          'Set up a clean repository structure with environment and dependency configuration.',
          'Implement the core technical architecture and verify against real-world data.',
          'Run thorough validation, testing, and performance or security checks.',
          'Prepare executive documentation, screenshots or demos, and submit your GitHub repository.',
        ];
  const deliverables =
    Array.isArray(task.deliverables) && task.deliverables.length > 0
      ? task.deliverables
      : [
          'Clean, documented GitHub repository',
          'Executive summary & README',
          'Verified working demo or report',
        ];
  const rubric = TRACK_RUBRICS[task.trackId] || TRACK_RUBRICS['backend-node'];
  const trackCode = (track?.id || task.trackId || 'DT')
    .split('-')
    .map((s) => s[0]?.toUpperCase() || '')
    .join('')
    .slice(0, 3);
  const docId = `DT-${trackCode}-${String(task.order || 1).padStart(2, '0')}`;

  return {
    docId,
    scenario: task.companyScenario || '',
    objectives,
    steps,
    deliverables,
    rubric,
    tools: task.techStack || [],
    estimatedHours: task.estimatedHours || 12,
    difficulty: task.difficulty || 'Intermediate',
    dataSourceName: task.dataSourceName || 'Official Dataset',
    dataSourceUrl: task.dataSourceUrl || '',
    customPdfUrl: task.customPdfUrl || '',
  };
}

export interface TrackProgressSummary {
  totalTasks: number;
  completedChecklist: number;
  submittedCount: number;
  approvedCount: number;
  percentComplete: number;
}

export function computeTrackProgress(
  trackId: string,
  tasks: TaskItem[],
  completedTaskIds: string[],
  submissions: Submission[],
): TrackProgressSummary {
  const trackTasks = tasks.filter((t) => t.trackId === trackId);
  const trackTaskIds = new Set(trackTasks.map((t) => t.id));
  const completedSet = new Set(completedTaskIds.filter((id) => trackTaskIds.has(id)));
  const trackSubs = submissions.filter((s) => s.trackId === trackId && trackTaskIds.has(s.taskId));
  const approvedSubs = trackSubs.filter((s) => s.status === 'approved');
  const combinedDone = new Set([
    ...Array.from(completedSet),
    ...approvedSubs.map((s) => s.taskId),
  ]);
  const totalTasks = trackTasks.length;
  const percentComplete = totalTasks > 0 ? Math.round((combinedDone.size / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedChecklist: completedSet.size,
    submittedCount: trackSubs.length,
    approvedCount: approvedSubs.length,
    percentComplete,
  };
}
