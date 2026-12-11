PROJECTS = [
    {
        "id": 1,
        "name": "Adaptive AI Assistant (Multi-LLM Gateway)",
        "architecture": "10-Stage Routing Pipeline",
        "statusLabel": "Multi-LLM Gateway",
        "description": "A multi-LLM gateway built on FastAPI and LangGraph that unifies several language model services behind one API. A 10-stage routing and evaluation pipeline selects the model for each query, backed by Redis response caching, PostgreSQL conversation persistence, SSE streaming, and token and cache telemetry. Currently being prepared for production deployment.",
        "keyMetric": "Up to 85% token cost reduction (internal evaluations)",
        "limitations": [
            "Requires active Redis cache broker for sub-50ms streaming response.",
            "Upstream rate limits bound to Gemini API quota."
        ],
        "github_url": "https://github.com/shubh7705/Adaptive-AI-Assistant",
        "tech": [
            "Python",
            "FastAPI",
            "React",
            "Next.js",
            "JavaScript",
            "PostgreSQL",
            "Redis",
            "Docker",
            "LangChain",
            "Google Gemini API",
            "REST APIs",
            "LangGraph",
            "SSE"
        ],
        "secondaryMetric": "Cached-response latency: 2.5 s -> <50 ms",
        "highlights": []
    },
    {
        "id": 2,
        "name": "CodeGraph AI: Graph-Augmented Code Retrieval",
        "architecture": "Graph-Augmented RAG",
        "statusLabel": "Code Retrieval",
        "description": "A repository-level question-answering system that combines AST parsing, semantic vector search, and dependency graph traversal to return source-grounded answers. Tree-sitter parses code with method- and class-level chunking, and Qdrant similarity search, symbol matching, and graph traversal are fused at query time.",
        "keyMetric": "~30% better answer relevance (internal evaluations)",
        "limitations": [],
        "github_url": "https://github.com/shubh7705/CodeGraphAI",
        "tech": [
            "Python",
            "FastAPI",
            "React.js",
            "Qdrant",
            "Tree-sitter",
            "Groq"
        ],
        "secondaryMetric": "500+ code symbols indexed · 1,000+ graph nodes and relationships",
        "highlights": []
    },
    {
        "id": 3,
        "name": "TorchGPT: Decoder-Only Transformer from Scratch",
        "architecture": "15M-Parameter Transformer",
        "statusLabel": "16.2 Perplexity",
        "description": "A 15M-parameter decoder-only Transformer implemented from scratch in PyTorch with multi-head self-attention, Rotary Positional Embeddings (RoPE), causal masking, and autoregressive text generation. Trained on 8M+ tokens, with comparisons across context lengths, positional encodings, and attention configurations.",
        "keyMetric": "16.2 validation perplexity",
        "limitations": [
            "Context window constrained to trained context length.",
            "Autoregressive generation memory scales with sequence length without KV-cache pruning."
        ],
        "github_url": "https://github.com/shubh7705/TorchGPT",
        "tech": [
            "Python",
            "PyTorch",
            "CUDA",
            "NumPy",
            "TensorBoard",
            "SentencePiece",
            "Mixed Precision Training"
        ],
        "secondaryMetric": "~41% lower inference latency and ~34% lower GPU memory with KV caching (own benchmarks)",
        "highlights": []
    },
    {
        "id": 4,
        "name": "WatchWise (Movie Discovery & Social Platform)",
        "description": (
            "A full-stack movie discovery, review, and recommendation platform with dynamic TMDb "
            "metadata synchronization, personalized content-based feeds, and community discussion features."
        ),
        "github_url": "https://github.com/shubh7705/WatchWise",
        "live_url": "https://watch-wise.vercel.app/",
        "highlights": [
            "Architected a full-stack movie recommendation and community platform with Django REST Framework (object-oriented backend design) and React (Vite), serving 40+ curated films with dynamic TMDb metadata sync and content-based, genre-weighted personalized feeds",
            "Built a custom Python CLI ingestion pipeline that parses plaintext film lists, queries TMDb for posters/trailers, and auto-populates the catalog with duplicate prevention, cutting manual data-entry effort by 90%",
            "Containerized the application with multi-stage Docker Compose on Linux, orchestrating a Gunicorn WSGI backend behind an Nginx reverse proxy for SPA routing, static asset caching, and single-command deployment",
        ],
        "tech": [
            "React 19", "Vite", "Django REST Framework", "Python",
            "PostgreSQL", "Docker", "Nginx", "TMDb API", "Gunicorn",
        ],
    },
]
