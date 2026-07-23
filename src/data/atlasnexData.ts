import { ServiceItem, IndustryItem, TechCategory, ProcessStep } from '../types';

export const COMPANY_INFO = {
  name: 'ATLASNEX SDN. BHD.',
  tagline: 'Enterprise AI Solutions That Transform Businesses',
  slogan: 'Innovate Smarter. Automate Faster. Grow Without Limits.',
  phone: '+60 17-381 4799',
  email: 'hello@atlasnex.my',
  registration: '202401089234 (1542109-X)',
  headquarters: 'Level 38, Menara Enterprise, Jalan Sultan Ismail, 50250 Kuala Lumpur, Malaysia',
  operatingHours: 'Mon - Fri: 09:00 - 18:00 (GMT+8)',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'strategy',
    title: 'AI Strategy & Consulting',
    tagline: 'Transformative enterprise roadmap and readiness frameworks',
    category: 'Strategy & Governance',
    description: 'We help C-suite executives and innovation leads identify high-ROI AI opportunities, navigate regulatory compliance, and execute seamless digital transformation roadmaps.',
    items: [
      'AI Readiness Assessment',
      'AI Strategy Development',
      'Digital Transformation Consulting',
      'AI Opportunity Identification',
      'Technology Advisory',
      'AI Implementation Roadmap'
    ],
    features: [
      'Comprehensive risk and compliance auditing',
      'Custom ROI and payback period forecasting',
      'Multi-year infrastructure transformation blueprints'
    ],
    architectureNote: 'Evaluates legacy IT stack, data governance frameworks, and cloud readiness to architect custom AI roadmaps.',
    iconName: 'Compass',
    size: 'large',
    accentColor: '#2563EB'
  },
  {
    id: 'custom-dev',
    title: 'Custom AI Development',
    tagline: 'Bespoke enterprise AI applications engineered for high performance',
    category: 'Engineering & Software',
    description: 'End-to-end development of proprietary AI software, custom neural network pipelines, and scalable enterprise platforms tailored to your business objectives.',
    items: [
      'Enterprise AI Applications',
      'AI Software Development',
      'Custom AI Platforms',
      'AI-Powered Web Applications',
      'AI Mobile Solutions',
      'API Development & Integration'
    ],
    features: [
      'Microservices-based cloud architecture',
      'High-throughput real-time inference APIs',
      'Enterprise SSO and RBAC access controls'
    ],
    architectureNote: 'Full-stack TypeScript, Python, C++, and Containerized GPU cluster deployment on AWS/GCP/Azure.',
    iconName: 'Cpu',
    size: 'medium',
    accentColor: '#60A5FA'
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning Solutions',
    tagline: 'Data-driven predictive intelligence and automated decision support',
    category: 'Advanced Analytics',
    description: 'Build robust, self-learning machine learning algorithms that analyze historic business patterns, predict market shifts, and optimize critical decisions.',
    items: [
      'Predictive Analytics',
      'Forecasting Models',
      'Recommendation Engines',
      'Customer Behavior Analysis',
      'Risk Prediction',
      'Intelligent Decision Support'
    ],
    features: [
      'Automated model drift detection',
      'Real-time streaming feature store integration',
      'Explainable AI (XAI) feature attribution'
    ],
    architectureNote: 'XGBoost, PyTorch, LightGBM, and custom Transformer models fine-tuned on clean historical data pipelines.',
    iconName: 'TrendingUp',
    size: 'horizontal',
    accentColor: '#4FD1C5'
  },
  {
    id: 'generative-ai',
    title: 'Generative AI Applications',
    tagline: 'Next-gen LLM assistants, RAG knowledge engines, and intelligent search',
    category: 'Generative Intelligence',
    description: 'Harness state-of-the-art Large Language Models and Retrieval-Augmented Generation (RAG) to automate customer inquiries, internal document search, and content synthesis.',
    items: [
      'AI Chatbots',
      'AI Virtual Assistants',
      'Knowledge Management Systems',
      'AI Content Generation',
      'Intelligent Search',
      'Document Intelligence'
    ],
    features: [
      'Zero data leakage with private VPC LLM deployments',
      'Multi-modal document parsing (PDFs, CAD, Audio)',
      'Sub-200ms semantic vector search indexing'
    ],
    architectureNote: 'Custom fine-tuned Llama 3, Gemini 1.5, DeepSeek, and Anthropic Claude models integrated with Milvus / Pinecone vector DBs.',
    iconName: 'Sparkles',
    size: 'vertical',
    accentColor: '#2563EB'
  },
  {
    id: 'intelligent-automation',
    title: 'Intelligent Automation',
    tagline: 'Autonomous process orchestration and smart workflow engines',
    category: 'Automation & Operations',
    description: 'Combine AI agents, RPA, and smart OCR to automate repetitive cross-departmental operations, eliminating manual entry and accelerating cycle times by up to 90%.',
    items: [
      'Workflow Automation',
      'Business Process Automation',
      'Intelligent Document Processing',
      'Robotic Process Automation',
      'Approval Workflow Automation',
      'Smart Task Orchestration'
    ],
    features: [
      'Self-healing automation workflows',
      'Human-in-the-loop validation dashboards',
      'Multi-system SAP / Salesforce / ERP connectors'
    ],
    architectureNote: 'Event-driven agent orchestration using Temporal, Apache Airflow, and autonomous multi-agent networks.',
    iconName: 'Workflow',
    size: 'large',
    accentColor: '#60A5FA'
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision Systems',
    tagline: 'Real-time video analytics, visual inspection, and spatial AI',
    category: 'Visual AI',
    description: 'Deploy high-precision computer vision models to monitor assembly lines, detect structural defects, analyze foot traffic, and automate quality assurance.',
    items: [
      'Image Recognition',
      'Object Detection',
      'Video Analytics',
      'Automated Inspection',
      'Quality Control',
      'Facial Recognition'
    ],
    features: [
      'Sub-15ms edge inference on NVIDIA Jetson hardware',
      'Multi-camera concurrent stream tracking',
      'High-speed anomaly and defect classification'
    ],
    architectureNote: 'YOLOv10, OpenCV, TensorRT, and DeepStream edge analytics pipelines with real-time RTSP stream processing.',
    iconName: 'Eye',
    size: 'medium',
    accentColor: '#4FD1C5'
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & BI',
    tagline: 'C-Suite executive dashboards and real-time operational telemetry',
    category: 'Business Intelligence',
    description: 'Turn complex enterprise data streams into interactive visual intelligence dashboards that empower leaders to make confident, data-backed decisions.',
    items: [
      'Executive Dashboards',
      'Business Intelligence Reporting',
      'Operational Analytics',
      'Performance Monitoring',
      'Data Visualization',
      'Predictive Business Insights'
    ],
    features: [
      'Live streaming WebSocket telemetry charts',
      'Natural language query interface for SQL',
      'Automated daily executive summary reports'
    ],
    architectureNote: 'Snowflake, Databricks, BigQuery, dbt, and custom React D3 / Recharts dashboard components.',
    iconName: 'BarChart3',
    size: 'horizontal',
    accentColor: '#2563EB'
  },
  {
    id: 'ai-integration',
    title: 'AI Integration Services',
    tagline: 'Seamlessly embed AI capabilities into legacy ERP, CRM & Cloud stacks',
    category: 'Enterprise Middleware',
    description: 'Bridge modern AI capabilities with your existing enterprise infrastructure without disrupting core business operations or compromising data security.',
    items: [
      'ERP Integration',
      'CRM Integration',
      'Enterprise Applications',
      'Cloud Infrastructure',
      'Third-Party APIs',
      'Legacy Modernization'
    ],
    features: [
      'Zero-downtime blue-green deployment',
      'Encrypted enterprise service bus (ESB)',
      'Custom REST, gRPC, and GraphQL gateways'
    ],
    architectureNote: 'Docker, Kubernetes, Kong API Gateway, and ISO27001-compliant enterprise data pipelines.',
    iconName: 'Layers',
    size: 'vertical',
    accentColor: '#60A5FA'
  }
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'government',
    name: 'Government & Public Sector',
    code: 'GOV-01',
    iconName: 'Building2',
    headline: 'Citizen-Centric Smart Governance & Automated Public Services',
    description: 'Empower public agencies with AI-driven document intelligence, constituent query resolution, urban planning analytics, and automated regulatory compliance.',
    statNumber: '85%',
    statLabel: 'Reduction in document processing backlog',
    useCases: [
      {
        title: 'Intelligent Permit & Tax Processing',
        description: 'Automated document extraction and verification for municipal and federal forms.',
        impact: 'Saves 120,000+ staff hours annually'
      },
      {
        title: 'Smart City Infrastructure Monitoring',
        description: 'Computer vision tracking traffic density, road maintenance, and public safety.',
        impact: '42% faster emergency response time'
      }
    ],
    architectureNote: 'FedRAMP & ISO 27001 compliant, air-gapped sovereign cloud deployments with strict encryption.',
    roiEstimate: '$3.4M estimated 3-year cost savings per department'
  },
  {
    id: 'finance',
    name: 'Financial Services & Banking',
    code: 'FIN-02',
    iconName: 'Landmark',
    headline: 'Real-Time Fraud Detection, Algorithmic Risk & Automated Wealth Advisory',
    description: 'Transform financial institutions with low-latency fraud detection engines, automated credit scoring models, AML compliance tracking, and generative financial reporting.',
    statNumber: '99.4%',
    statLabel: 'Precision in real-time fraud transaction scoring',
    useCases: [
      {
        title: 'Autonomous Fraud Detection Engine',
        description: 'Sub-10ms transaction risk evaluation using ensemble graph neural networks.',
        impact: 'Prevented $18M+ in fraudulent charges'
      },
      {
        title: 'LLM Financial Document Audit',
        description: 'Automated synthesis and risk extraction from earnings reports and SEC filings.',
        impact: '10x faster loan underwriting cycle'
      }
    ],
    architectureNote: 'SOC 2 Type II certified pipeline, HSM key management, real-time Kafka streaming architecture.',
    roiEstimate: '4.8x average ROI within 12 months'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    code: 'MED-03',
    iconName: 'Activity',
    headline: 'Precision Diagnostics, Clinical Workflow Automation & Patient Insights',
    description: 'Accelerate diagnostic accuracy with computer vision medical imaging, streamline patient triage with conversational AI, and automate clinical notes generation.',
    statNumber: '3.2x',
    statLabel: 'Faster diagnostic imaging triage',
    useCases: [
      {
        title: 'AI Medical Imaging Diagnostics',
        description: 'Computer vision assistance detecting subtle anomalies in CT scans and MRIs.',
        impact: '98.7% diagnostic accuracy assist'
      },
      {
        title: 'Ambient Doctor Assistant',
        description: 'Automated clinical documentation capturing doctor-patient consultations.',
        impact: 'Saves clinicians 2.5 hours per shift'
      }
    ],
    architectureNote: 'HIPAA & GDPR compliant data pipelines with anonymized patient telemetry and zero-retention storage.',
    roiEstimate: '35% reduction in administrative burnout costs'
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industry 4.0',
    code: 'MFG-04',
    iconName: 'Factory',
    headline: 'Predictive Maintenance, Defect Detection & Autonomous Supply Chains',
    description: 'Minimize unscheduled factory downtime with vibration/acoustic IoT predictive maintenance models and automated optical inspection cameras.',
    statNumber: '94%',
    statLabel: 'Reduction in unexpected equipment failure',
    useCases: [
      {
        title: 'High-Speed Optical Defect Classifier',
        description: 'Sub-millisecond visual inspection on conveyor belts running at 20m/sec.',
        impact: 'Eliminates 99.2% of defective product shipments'
      },
      {
        title: 'Predictive Machinery Maintenance',
        description: 'Sensor analytics forecasting bearing wear and thermal anomalies weeks in advance.',
        impact: '$2.1M saved per manufacturing facility'
      }
    ],
    architectureNote: 'Edge AI processing using NVIDIA TensorRT on Jetson AGX Orin units connected to PLC systems via OPC-UA.',
    roiEstimate: 'Payback achieved in less than 6 months'
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    code: 'RET-05',
    iconName: 'ShoppingBag',
    headline: 'Hyper-Personalized Shopping, Demand Forecasting & Smart Inventory',
    description: 'Boost conversion rates with AI recommendation engines, dynamic pricing models, computer vision self-checkout, and automated visual search.',
    statNumber: '38%',
    statLabel: 'Increase in average basket size',
    useCases: [
      {
        title: 'Real-Time Neural Recommendation Engine',
        description: 'Personalized product feeds adapting dynamically to user clickstream intent.',
        impact: '+24% boost in e-commerce revenue'
      },
      {
        title: 'Predictive Demand & Inventory Reordering',
        description: 'ML forecasting stock requirements based on weather, trends, and seasonal signals.',
        impact: '30% decrease in overstock write-offs'
      }
    ],
    architectureNote: 'Sub-50ms vector search querying 10M+ SKU catalog embeddings in real time.',
    roiEstimate: '5.2x return on digital advertising and inventory spend'
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    code: 'LOG-06',
    iconName: 'Truck',
    headline: 'Dynamic Route Optimization, Autonomous Dispatch & Fleet Telemetry',
    description: 'Streamline global freight with AI-driven route planning, automated warehouse robotics, document OCR for bills of lading, and delivery ETA prediction.',
    statNumber: '28%',
    statLabel: 'Fuel and operational cost reduction',
    useCases: [
      {
        title: 'Multi-Stop Fleet Route Optimizer',
        description: 'Solves complex vehicle routing problems with real-time traffic and weather factors.',
        impact: 'Saves 1.8M liters of fuel annually'
      },
      {
        title: 'Autonomous Freight Document Processing',
        description: 'Extracts customs, cargo manifests, and invoices in 40+ languages instantly.',
        impact: '90% faster port clearance cycles'
      }
    ],
    architectureNote: 'Geospatial indexing using H3 hexagonal grids paired with graph neural networks.',
    roiEstimate: '$1.8M saved per 500-fleet operations'
  },
  {
    id: 'construction',
    name: 'Construction & Real Estate',
    code: 'CON-07',
    iconName: 'HardHat',
    headline: 'Drone Computer Vision, AI Safety Monitoring & Automated Valuation',
    description: 'Transform jobsites with drone-based progress tracking, automated PPE safety hazard alerts, BIM model AI analysis, and predictive property valuation.',
    statNumber: '45%',
    statLabel: 'Fewer jobsite safety compliance violations',
    useCases: [
      {
        title: 'Autonomous Drone Jobsite Audit',
        description: 'Generates 3D spatial progress maps comparing physical build to CAD/BIM plans.',
        impact: 'Eliminates costly construction rework'
      },
      {
        title: 'Predictive Real Estate Valuation Model',
        description: 'Analyzes demographic, economic, and satellite imagery data for yield forecasts.',
        impact: 'Identifies high-growth investment targets'
      }
    ],
    architectureNote: 'Photogrammetry point-cloud parsing and YOLO-v10 site monitoring analytics.',
    roiEstimate: '18% reduction in overall project budget variance'
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    code: 'EDU-08',
    iconName: 'GraduationCap',
    headline: 'Adaptive AI Tutors, Automated Grading & Student Retention Analytics',
    description: 'Personalize learning journeys with generative AI tutors, automated rubric grading engines, and predictive analytics identifying students requiring early support.',
    statNumber: '65%',
    statLabel: 'Higher student course completion rates',
    useCases: [
      {
        title: '24/7 AI Learning Assistant',
        description: 'Custom fine-tuned pedagogical assistant explaining concepts in natural voice/text.',
        impact: 'Provides individualized 1-on-1 tutoring'
      },
      {
        title: 'Automated Code & Essay Evaluator',
        description: 'Instant feedback on assignments with detailed guidance and anti-plagiarism checks.',
        impact: 'Saves educators 15+ hours weekly'
      }
    ],
    architectureNote: 'Multi-lingual LLM agents with strict safety guardrails and institutional privacy.',
    roiEstimate: '2.5x increase in platform user retention'
  },
  {
    id: 'telecom',
    name: 'Telecommunications',
    code: 'TEL-09',
    iconName: 'Radio',
    headline: 'Autonomous 5G Network Optimization & Churn Prediction',
    description: 'Optimize cell tower traffic loads, predict fiber optic line faults before downtime occurs, and resolve customer network issues with autonomous diagnostic agents.',
    statNumber: '99.99%',
    statLabel: 'Target network uptime SLA',
    useCases: [
      {
        title: 'Self-Healing 5G Network Orchestration',
        description: 'Dynamically re-routes signal traffic during peak load events.',
        impact: '32% reduction in drop-call incidents'
      },
      {
        title: 'Subscriber Churn Forecasting',
        description: 'Identifies dissatisfied user signals 60 days before contract expiration.',
        impact: 'Saved $6.5M in annual subscriber revenue'
      }
    ],
    architectureNote: 'High-frequency event stream analytics monitoring millions of network nodes per second.',
    roiEstimate: '6x return through subscriber retention'
  },
  {
    id: 'professional-services',
    name: 'Professional Services & Legal',
    code: 'PRO-10',
    iconName: 'Briefcase',
    headline: 'AI Legal Discovery, Intelligent Contract Auditing & Knowledge Synthesis',
    description: 'Supercharge law firms, accounting practices, and management consultancies with automated contract analysis, clause extraction, and instant enterprise knowledge search.',
    statNumber: '80%',
    statLabel: 'Faster contract review cycle times',
    useCases: [
      {
        title: 'Autonomous Legal Due Diligence',
        description: 'Scans thousands of corporate merger contracts for risk exposure and indemnities.',
        impact: 'Reduces review time from weeks to hours'
      },
      {
        title: 'Enterprise Knowledge Graph RAG',
        description: 'Queries decades of historical case studies and client deliverables instantly.',
        impact: 'Unlocks institutional knowledge'
      }
    ],
    architectureNote: 'End-to-end vector database RAG architecture with granular document-level permission controls.',
    roiEstimate: '3.8x increase in billable partner efficiency'
  }
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'ai-core',
    name: 'Artificial Intelligence & Core Models',
    description: 'State-of-the-art foundational model architectures, deep learning frameworks, and transformer pipelines.',
    nodes: [
      { name: 'LLMs & Foundation Models', level: 'State of the Art', description: 'Fine-tuned Llama 3, Gemini 1.5, DeepSeek R1, Claude 3.5 Sonnet deployments', spec: 'Multi-modal context handling up to 2M tokens' },
      { name: 'Deep Learning Frameworks', level: 'Production Grade', description: 'PyTorch 2.4, TensorFlow 2.16, JAX, CUDA 12 accelerated neural networks', spec: 'Distributed multi-GPU training clusters' },
      { name: 'Predictive & Ensemble Algortihms', level: 'High Accuracy', description: 'XGBoost, LightGBM, CatBoost, Random Forests for structured data', spec: 'Sub-5ms inference latency' },
      { name: 'Natural Language Processing (NLP)', level: 'Multilingual', description: 'Transformer tokenizers, Sentiment, Entity Extraction, Semantic Clustering', spec: 'Supports 60+ languages with domain jargon support' }
    ]
  },
  {
    id: 'vision-agents',
    name: 'Computer Vision & AI Agents',
    description: 'Spatial computing, real-time video analytics, and multi-agent autonomous decision systems.',
    nodes: [
      { name: 'Computer Vision Engines', level: 'Real-Time Edge', description: 'YOLOv10, OpenCV, TensorRT, Segment Anything (SAM 2)', spec: '60+ FPS processing on 4K multi-camera streams' },
      { name: 'Autonomous AI Agents', level: 'Multi-Agent', description: 'LangGraph, AutoGen, CrewAI, Custom Orchestration state machines', spec: 'Self-correcting, tool-calling multi-step reasoning' },
      { name: 'Vector Search & Embeddings', level: 'Sub-20ms Search', description: 'Milvus, Qdrant, Pinecone, FAISS for dense high-dimensional semantic search', spec: 'Indexes 100M+ vector embeddings with HNSW graphs' },
      { name: 'Multimodal Document Intelligence', level: 'Structured Extract', description: 'LayoutLM, OCR-TrOCR, Donut, Unstructured IO parsing engine', spec: 'Extracts tables, signatures, and handwriting' }
    ]
  },
  {
    id: 'data-cloud',
    name: 'Data Engineering & Scalable Cloud',
    description: 'Enterprise data lakes, real-time feature stores, MLOps automation, and sovereign cloud infrastructure.',
    nodes: [
      { name: 'Enterprise Cloud Infrastructure', level: 'Multi-Cloud', description: 'AWS, Google Cloud, Microsoft Azure, Sovereign On-Premises GPU clusters', spec: 'Auto-scaling Kubernetes (EKS/GKE) with GPU nodes' },
      { name: 'MLOps & CI/CD Pipelines', level: 'Continuous Learning', description: 'Kubeflow, MLflow, Weights & Biases, DVC data versioning', spec: 'Automated retraining upon model drift detection' },
      { name: 'Data Lakes & Streaming Warehouses', level: 'Petabyte Scale', description: 'Snowflake, Databricks, Apache Kafka, BigQuery, dbt transformers', spec: 'Real-time ETL streaming with sub-second ingestion' },
      { name: 'Security, Privacy & Governance', level: 'Enterprise Bank Grade', description: 'ISO 27001, SOC 2 Type II, HIPAA, Zero-Trust network architecture', spec: 'AES-256 encryption at rest and in transit' }
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    tagline: 'Deep dive technical audit & strategic alignment',
    summary: 'We evaluate your business goals, legacy IT infrastructure, data assets, and operational bottlenecks to uncover the highest-value AI integration opportunities.',
    deliverables: [
      'AI Readiness Audit Report',
      'Technical Feasibility Assessment',
      'ROI & Impact Prioritization Matrix',
      'Data Cleanliness & Security Checklist'
    ],
    duration: '1 - 2 Weeks',
    keyActivity: 'Executive workshops, data schema inspection, stakeholder interviews'
  },
  {
    number: '02',
    title: 'Strategy',
    tagline: 'Blueprint architecture & technical roadmap',
    summary: 'Our enterprise architects draft the system design, select optimal model weights or custom algorithms, outline data pipelines, and establish security compliance protocols.',
    deliverables: [
      'Comprehensive AI System Architecture',
      'Model Selection & Fine-Tuning Specification',
      'Data Pipeline & Vector Store Blueprint',
      'Enterprise Governance & Compliance Plan'
    ],
    duration: '2 - 3 Weeks',
    keyActivity: 'API mapping, infrastructure sizing, risk mitigation modeling'
  },
  {
    number: '03',
    title: 'Design & Development',
    tagline: 'Agile development, model training & integration',
    summary: 'Our engineering team builds custom neural networks, fine-tunes LLMs, develops high-throughput backend APIs, and crafts intuitive enterprise web/mobile user interfaces.',
    deliverables: [
      'Custom Model Weights & Fine-Tuned Checkpoints',
      'High-Performance Microservice APIs',
      'Executive Web Dashboard & UI Components',
      'Automated Test Suites & Benchmarks'
    ],
    duration: '6 - 12 Weeks',
    keyActivity: 'Model training, hyperparameter tuning, frontend/backend sprint releases'
  },
  {
    number: '04',
    title: 'Deployment',
    tagline: 'Zero-downtime integration & production launch',
    summary: 'We deploy the AI solution into your cloud or on-premises environment using automated Kubernetes pipelines, conducting load testing and real-time validation.',
    deliverables: [
      'Live Production Cloud / On-Prem Deployment',
      'Enterprise SSO & RBAC Integration',
      'Redundant Failover & Load Balancing Setup',
      'Operational Handover & Team Training'
    ],
    duration: '2 - 4 Weeks',
    keyActivity: 'Staging validation, blue-green deployment, stress testing, security hardening'
  },
  {
    number: '05',
    title: 'Support & Optimization',
    tagline: 'Continuous MLOps, model retraining & 24/7 SLA',
    summary: 'Post-launch, our MLOps engines continuously monitor model accuracy, prevent drift with automated retraining, and maintain guaranteed uptime SLAs.',
    deliverables: [
      '24/7 Enterprise SLA Support',
      'Automated Model Drift Alerting Dashboard',
      'Quarterly Performance & Feature Upgrades',
      'Dedicated MLOps Support Engineer'
    ],
    duration: 'Ongoing Enterprise Partnership',
    keyActivity: 'Model monitoring, continuous active learning, infrastructure scaling'
  }
];

export const COMPARISON_POINTS = [
  {
    feature: 'Solution Architecture',
    atlasnex: 'Tailor-made, proprietary AI models trained exclusively on your business data.',
    traditional: 'Generic off-the-shelf SaaS templates with limited customization flexibility.'
  },
  {
    feature: 'Data Ownership & Privacy',
    atlasnex: '100% Data Sovereignty. Models hosted in your isolated private VPC or on-prem.',
    traditional: 'Data sent to shared multi-tenant cloud servers with potential leakage risks.'
  },
  {
    feature: 'Deployment Speed',
    atlasnex: 'Rapid 8 to 12-week deployment using modular enterprise pre-built components.',
    traditional: 'Sluggish 6 to 18-month legacy consulting development cycles.'
  },
  {
    feature: 'System Integration',
    atlasnex: 'Native deep integration with legacy SAP, Salesforce, custom DBs, and cloud stacks.',
    traditional: 'Shallow API wrappers requiring expensive custom middleware wrappers.'
  },
  {
    feature: 'Performance & Accuracy SLA',
    atlasnex: 'Guaranteed accuracy benchmarks, sub-100ms latency, and 99.9% uptime SLA.',
    traditional: 'Best-effort response times without strict enterprise SLA guarantees.'
  },
  {
    feature: 'Ongoing MLOps & Support',
    atlasnex: 'Continuous automated retraining, model drift prevention, and dedicated support.',
    traditional: 'Hand-off software without long-term model maintenance or retraining.'
  }
];
