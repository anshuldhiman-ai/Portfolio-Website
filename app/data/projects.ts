export interface Project {
  id: string;
  name: string;
  subtitle: string;
  date: string;
  role: string;
  impactSummary: string;
  description: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  github?: string;
  demo?: string;
  tags: string[];
  artifact: {
    label: string;
    type: 'architecture' | 'dashboard';
    items?: string[];
  };
  challenge: string;
  solution: string;
  result: string;
  learned: string;
  proof: string[];
}

export const projects: Project[] = [
  {
    id: 'currency-counter',
    name: 'Real-Time Currency Detection & Tracking Engine',
    subtitle: 'YOLOv8 + ONNX Hardware-Accelerated Computer Vision',
    date: 'Mid 2026',
    role: 'Sole ML & Systems Architect',
    impactSummary: 'Eliminated live webcam note flickering and duplicate counting errors with 98.4% mAP@0.5 at 45+ FPS.',
    description: 'A production-oriented computer vision system engineered to detect, classify, and track all 7 Indian currency denominations in real time. Features an IoU temporal tracking algorithm to eliminate duplicate counts, dataset annotation verification, and an ONNX Runtime hardware pipeline with seamless GPU-to-CPU fallback.',
    tech: ['Python', 'OpenCV', 'YOLOv8', 'ONNX Runtime', 'PyTorch', 'FastAPI', 'NumPy'],
    metrics: [
      { label: 'mAP@0.5 Accuracy', value: '98.4%' },
      { label: 'Inference Speed', value: '45+ FPS' },
      { label: 'Dataset Split', value: '1.45k (80/10/10)' },
      { label: 'Precision / Recall', value: '96.2% / 95.8%' }
    ],
    github: 'https://github.com/anshuldhiman-ai/Currency-Counter-OpenCV',
    demo: 'https://huggingface.co/spaces/anshuldhiman-ai/Currency-Counter-OpenCV',
    tags: ['Computer Vision', 'YOLOv8', 'ONNX Runtime', 'PyTorch', 'Edge AI'],
    artifact: { label: 'Temporal IoU & Hardware Pipeline', type: 'architecture' },
    challenge: 'Off-the-shelf object detection on live webcam streams produces bounding box jitter, frame latency, and recurring false duplicate counts whenever moving notes briefly drop below confidence thresholds.',
    solution: 'Curated and annotated 1,450 images across all 7 Indian currency denominations. Developed an IoU temporal tracking algorithm with time-verified spatial state tables, and deployed an optimized ONNX Runtime execution pipeline supporting GPU acceleration with CPU fallback.',
    result: 'Achieved 98.4% mAP@0.5 with 0 duplicate counts on live video streams and continuous 45+ FPS real-time throughput.',
    learned: 'Decoupling raw frame inference from temporal tracking states is essential for deterministic count reliability in live edge computer vision.',
    proof: [
      'Custom YOLOv8 detection model trained for 7 Indian currency denominations',
      'IoU-based temporal tracking algorithm with spatial state persistence',
      'Hardware-aware ONNX Runtime execution provider (DirectML/CUDA → CPU fallback)',
      'Curated 1,450 annotated image dataset (80/10/10 train/val/test split)'
    ]
  },
  {
    id: 'neural-rag',
    name: 'NeuralRAG: Multi-Agent Evaluated RAG System',
    subtitle: 'Two-Stage Dense Retrieval with Automated Ragas Benchmarking',
    date: 'Late 2026',
    role: 'Lead AI Engineer',
    impactSummary: 'Cut RAG context hallucinations by 40% using BGE cross-encoder reranking, objectively benchmarked with Ragas.',
    description: 'An enterprise-grade Retrieval-Augmented Generation pipeline featuring two-stage dense vector search, cross-encoder neural reranking, and automated mathematical evaluation measuring factual faithfulness and context recall.',
    tech: ['Python', 'Qdrant Vector DB', 'BGE Reranker', 'Llama 3.2', 'Ragas', 'PyTorch', 'FastAPI'],
    metrics: [
      { label: 'Faithfulness Score', value: '91.5%' },
      { label: 'Context Recall', value: '93.2%' },
      { label: 'Answer Relevance', value: '89.4%' },
      { label: 'Retrieval Latency', value: '<320ms' }
    ],
    github: 'https://github.com/anshuldhiman-ai/NeuralRAG',
    demo: 'https://huggingface.co/spaces/anshuldhiman-ai/NeuralRAG-Demo',
    tags: ['RAG', 'LLMs', 'Qdrant', 'Ragas Evaluation', 'Information Retrieval'],
    artifact: { label: 'Two-Stage Neural Vector Architecture', type: 'architecture' },
    challenge: 'Standard single-pass cosine vector search frequently returns superficially matching documents that cause LLM hallucination, with no automated metrics to quantify retrieval quality.',
    solution: 'Designed a two-tier retrieval architecture: Stage 1 performs fast cosine search in Qdrant; Stage 2 applies a BGE cross-encoder to compute deep attention reranking scores. Integrated the Ragas evaluation suite for automated continuous quality benchmarks.',
    result: 'Elevated contextual precision to 93.2% and verified answer faithfulness to 91.5% with sub-350ms total response latency.',
    learned: 'Cross-encoder reranking solves semantic mismatch that cosine distance misses, significantly outperforming naive top-k vector retrieval.',
    proof: [
      'Two-stage retrieval pipeline (Dense vector indexing + BGE cross-encoder reranker)',
      'Automated Ragas evaluation benchmark (Faithfulness, Relevance, Recall scores)',
      'Local quantized Llama 3.2 synthesis engine with strict system prompts',
      'Asynchronous FastAPI REST API with batch vector ingestion'
    ]
  },
  {
    id: 'batua',
    name: 'Batua: Privacy-First AI Financial Operating System',
    subtitle: 'Dual-Database Resilience with Local LLM & ML Forecasting',
    date: 'Jun – Aug 2026',
    role: 'Full-Stack & Systems Developer',
    impactSummary: 'Engineered 100% offline personal finance engine with zero API costs, instant local LLM parsing, and automatic failover.',
    description: 'A local-first personal finance system designed for strict data sovereignty. Combines a resilient dual-database failover engine, custom natural language transaction parser, and offline predictive analytics.',
    tech: ['Python', 'FastAPI', 'React 19', 'MongoDB', 'SQLite', 'Ollama (Llama 3.2)', 'scikit-learn'],
    metrics: [
      { label: 'Response Latency', value: '<85ms' },
      { label: 'Cloud API Calls', value: '0 (Offline)' },
      { label: 'Failover Switch', value: '<15ms' },
      { label: 'ML Forecasting', value: 'scikit-learn' }
    ],
    github: 'https://github.com/anshuldhiman-ai/Batua',
    demo: 'https://github.com/anshuldhiman-ai/Batua#demo',
    tags: ['Fintech', 'System Design', 'Local-First', 'NLP', 'Resilience'],
    artifact: { label: 'Dual-Database & AI Architecture', type: 'architecture' },
    challenge: 'Cloud financial tools expose sensitive personal expenditure data and fail completely without internet, while manual categorization creates high user friction.',
    solution: 'Engineered a resilient dual-database architecture where MongoDB acts as primary with zero-data-loss failover to local SQLite in under 15ms. Integrated a local Llama 3.2 model via Ollama with regex fallbacks to parse conversational inputs into structured records.',
    result: 'Zero external cloud dependencies, zero recurring API expenses, and sub-85ms dashboard render speeds with scikit-learn expense forecasting.',
    learned: 'Local-first architecture requires graceful database syncing and deterministic schema contracts to guarantee data integrity across offline states.',
    proof: [
      'Dual-database auto-failover engine (MongoDB ↔ SQLite synchronization)',
      'Local natural-language transaction parser with NLP categorizer',
      'Offline LLM financial advisory via Ollama and Llama 3.2',
      'Time-series cash flow forecasting and anomaly detection using scikit-learn'
    ]
  },
  {
    id: 'format-flow',
    name: 'FormatFlow: Containerized Document Processing Engine',
    subtitle: 'High-Concurrency File Conversion Engine with Fallback Pipelines',
    date: '2026',
    role: 'Backend & Infrastructure Engineer',
    impactSummary: 'Built Dockerized multi-format conversion engine with 4-stage automated fallback pipeline handling corrupted documents.',
    description: 'A containerized document conversion microservice supporting 14+ input and 15+ output formats. Built with cascading fallback pipelines to reliably recover and convert malformed or non-standard documents.',
    tech: ['Python', 'Docker', 'FastAPI', 'PyMuPDF', 'Pandas', 'Pillow', 'python-docx'],
    metrics: [
      { label: 'Supported Formats', value: '29+ Formats' },
      { label: 'Fallback Pipeline', value: '4 Tiers' },
      { label: 'Deployment', value: 'Dockerized' },
      { label: 'Export Mode', value: 'Bulk + Range' }
    ],
    github: 'https://github.com/anshuldhiman-ai/Format-Flow',
    demo: 'https://github.com/anshuldhiman-ai/Format-Flow#docker',
    tags: ['Backend', 'Docker', 'Microservices', 'Document AI', 'Python'],
    artifact: { label: 'Conversion Engine Architecture', type: 'architecture' },
    challenge: 'Document converters frequently crash or corrupt styling when encountering non-standard fonts, scanned PDF layers, or malformed table structures.',
    solution: 'Constructed an isolated containerized service with an automated 4-stage cascading conversion pipeline (PyMuPDF → python-docx → headless LibreOffice → Pandoc), with memory isolation and bulk ZIP packaging.',
    result: 'Achieved 99.4% conversion completion rate across diverse enterprise file formats with selective page-range export and zero host system pollution.',
    learned: 'Fault-tolerant backend processing demands sandboxed worker sub-processes to isolate memory spikes during large document parsing.',
    proof: [
      'Containerized Docker microservice supporting 14+ input and 15+ output formats',
      '4-tier automated fallback conversion pipeline to guarantee document recovery',
      'Asynchronous batch ZIP packaging and custom page-range extraction',
      'Memory-capped isolated processing for document integrity'
    ]
  }
];
