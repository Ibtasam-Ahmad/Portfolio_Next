/**
 * Canonical destination for every technology named in the Tech Stack (About)
 * and in the project tag lists.
 *
 * Products point at their own homepage or docs; concepts that have no vendor
 * (RAG, NLP, Agentic AI…) point at the closest thing to a canonical reference.
 *
 * Keys are lowercased — look them up through `techLink()`, never directly, so
 * casing in content.json never has to match this file. A label with no entry
 * renders as a plain, unlinked chip, so adding a tag to content.json can never
 * break the build or produce a dead link.
 */
const TECH_LINKS: Record<string, string> = {
  // ── Languages & core AI/ML ──
  python: 'https://www.python.org',
  openai: 'https://openai.com',
  chatgpt: 'https://chatgpt.com',
  'gpt-4o': 'https://openai.com/index/hello-gpt-4o/',
  claude: 'https://www.anthropic.com/claude',
  gemini: 'https://gemini.google.com',
  'google ai': 'https://ai.google.dev',
  deepseek: 'https://www.deepseek.com',
  llama: 'https://www.llama.com',
  'llama 3': 'https://www.llama.com',
  'hugging face': 'https://huggingface.co',
  langchain: 'https://www.langchain.com',
  langgraph: 'https://langchain-ai.github.io/langgraph/',
  tensorflow: 'https://www.tensorflow.org',
  keras: 'https://keras.io',
  yolo: 'https://docs.ultralytics.com',
  qiskit: 'https://www.ibm.com/quantum/qiskit',
  pennylane: 'https://pennylane.ai',
  pytorch: 'https://pytorch.org',
  unsloth: 'https://unsloth.ai',
  abacusai: 'https://abacus.ai',
  mistral: 'https://mistral.ai',
  groq: 'https://groq.com',
  'scikit-learn': 'https://scikit-learn.org',
  whisper: 'https://openai.com/index/whisper/',

  // ── Agents & protocols ──
  mcp: 'https://modelcontextprotocol.io',
  'openai agents sdk': 'https://openai.github.io/openai-agents-python/',
  crewai: 'https://www.crewai.com',
  autogen: 'https://microsoft.github.io/autogen/',
  llamaindex: 'https://www.llamaindex.ai',

  // ── Fine-tuning & serving ──
  'lora & qlora': 'https://arxiv.org/abs/2106.09685',
  quantization: 'https://huggingface.co/docs/optimum/en/concept_guides/quantization',
  vllm: 'https://docs.vllm.ai',
  tgi: 'https://huggingface.co/docs/text-generation-inference',
  triton: 'https://developer.nvidia.com/triton-inference-server',
  openrouter: 'https://openrouter.ai',
  'sentence transformers': 'https://sbert.net',

  // ── Evaluation & observability ──
  langsmith: 'https://www.langchain.com/langsmith',
  langfuse: 'https://langfuse.com',
  ragas: 'https://docs.ragas.io',
  'weights & biases': 'https://wandb.ai',
  guardrails: 'https://github.com/guardrails-ai/guardrails',

  // ── Mathematics & theory ──
  'linear algebra': 'https://en.wikipedia.org/wiki/Linear_algebra',
  'probability & statistics': 'https://en.wikipedia.org/wiki/Statistics',
  optimization: 'https://en.wikipedia.org/wiki/Mathematical_optimization',
  'numerical methods': 'https://en.wikipedia.org/wiki/Numerical_analysis',
  'time series analysis': 'https://en.wikipedia.org/wiki/Time_series',
  'quantum machine learning': 'https://en.wikipedia.org/wiki/Quantum_machine_learning',

  // ── Concepts (no vendor — canonical reference instead) ──
  rag: 'https://arxiv.org/abs/2005.11401',
  'agentic ai': 'https://platform.openai.com/docs/guides/agents',
  'multi-agent': 'https://en.wikipedia.org/wiki/Multi-agent_system',
  'multi-agent systems': 'https://en.wikipedia.org/wiki/Multi-agent_system',
  'vector search': 'https://en.wikipedia.org/wiki/Nearest_neighbor_search',
  llms: 'https://en.wikipedia.org/wiki/Large_language_model',
  nlp: 'https://en.wikipedia.org/wiki/Natural_language_processing',
  'computer vision': 'https://en.wikipedia.org/wiki/Computer_vision',
  ml: 'https://en.wikipedia.org/wiki/Machine_learning',
  lstm: 'https://en.wikipedia.org/wiki/Long_short-term_memory',
  'recommender systems': 'https://en.wikipedia.org/wiki/Recommender_system',

  // ── Backend & APIs ──
  django: 'https://www.djangoproject.com',
  'django rest': 'https://www.django-rest-framework.org',
  fastapi: 'https://fastapi.tiangolo.com',
  flask: 'https://flask.palletsprojects.com',
  celery: 'https://docs.celeryq.dev',
  pydantic: 'https://docs.pydantic.dev',
  elevenlabs: 'https://elevenlabs.io',
  twilio: 'https://www.twilio.com',
  vapi: 'https://vapi.ai',

  sqlalchemy: 'https://www.sqlalchemy.org',
  'retell ai': 'https://www.retellai.com',
  opencv: 'https://opencv.org',
  'node.js': 'https://nodejs.org',

  // ── Added with the newer projects ──
  prometheus: 'https://prometheus.io',
  grafana: 'https://grafana.com',
  expo: 'https://expo.dev',
  'react native': 'https://reactnative.dev',
  prisma: 'https://www.prisma.io',

  // ── Current models ──
  qwen: 'https://huggingface.co/Qwen',
  gemma: 'https://ai.google.dev/gemma',
  inkling: 'https://thinkingmachines.ai',
  'claude skills': 'https://code.claude.com/docs/en/skills',

  // ── Automation & integrations ──
  'make.com': 'https://www.make.com',
  salesforce: 'https://www.salesforce.com',
  hubspot: 'https://www.hubspot.com',
  jira: 'https://www.atlassian.com/software/jira',
  'google workspace': 'https://workspace.google.com',
  'google sheets': 'https://workspace.google.com/products/sheets/',
  playwright: 'https://playwright.dev',
  wordpress: 'https://wordpress.org',

  // ── Frontend ──
  typescript: 'https://www.typescriptlang.org',
  vite: 'https://vite.dev',
  react: 'https://react.dev',
  'next.js': 'https://nextjs.org',
  streamlit: 'https://streamlit.io',
  'tailwind css': 'https://tailwindcss.com',

  // ── Databases & vector stores ──
  postgresql: 'https://www.postgresql.org',
  mysql: 'https://www.mysql.com',
  supabase: 'https://supabase.com',
  airtable: 'https://www.airtable.com',
  redis: 'https://redis.io',
  mongodb: 'https://www.mongodb.com',
  faiss: 'https://faiss.ai',
  pinecone: 'https://www.pinecone.io',
  chroma: 'https://www.trychroma.com',
  qdrant: 'https://qdrant.tech',
  weaviate: 'https://weaviate.io',
  pgvector: 'https://github.com/pgvector/pgvector',
  bigquery: 'https://cloud.google.com/bigquery',

  // ── Cloud & DevOps ──
  docker: 'https://www.docker.com',
  kubernetes: 'https://kubernetes.io',
  aws: 'https://aws.amazon.com',
  'google cloud': 'https://cloud.google.com',
  azure: 'https://azure.microsoft.com',
  'github actions': 'https://github.com/features/actions',
  vercel: 'https://vercel.com',

  // ── AI dev tools ──
  cursor: 'https://cursor.com',
  'claude code': 'https://docs.claude.com/en/docs/claude-code/overview',
  'github copilot': 'https://github.com/features/copilot',
  'openai codex': 'https://openai.com/codex/',
  windsurf: 'https://windsurf.com',
};

export function techLink(label: string): string | undefined {
  return TECH_LINKS[label.trim().toLowerCase()];
}
