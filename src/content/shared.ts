// Dados que não mudam com o idioma.
// Fontes: currículo (19/11/2026), PRs da MercadoPhone, GitHub e portfólio antigo.
// Só entram tecnologias ligadas a um trabalho, projeto ou estudo (revisão de 28/11/2026).

export const profile = {
  name: "Christopher Moreira",
  role: "AI Engineer · Full Stack",
  email: "christophermoreira.dev@gmail.com",
  links: {
    github: "https://github.com/Christopher-Moreira",
    linkedin: "https://www.linkedin.com/in/chr%C3%ADsmoreiradev/",
    medium: "https://medium.com/@moreirachristopher100",
  },
};

export const coreStack = ["Python", "TypeScript", "React", "Next.js", "LangGraph", "AWS", "Docker", "PostgreSQL"];

/* ---------- Catálogo completo de tecnologias ---------- */

export type TechGroup = "ai" | "lang" | "backend" | "frontend" | "data" | "cloud" | "devops" | "quality" | "security";

export type Tech = { id: string; label: string; group: TechGroup };

const t = (group: TechGroup, ...items: [string, string][]): Tech[] => items.map(([id, label]) => ({ id, label, group }));

export const techs: Tech[] = [
  ...t("ai", ["llm", "LLMs"], ["langchain", "LangChain"], ["langgraph", "LangGraph"], ["react-agent", "Agentes ReAct"], ["mcp", "MCP"], ["rag", "RAG"], ["embeddings", "Embeddings"], ["pgvector", "pgvector"], ["hnsw", "HNSW"], ["prompt-caching", "Prompt caching"], ["openrouter", "OpenRouter"], ["anthropic", "Anthropic"], ["bedrock", "Amazon Bedrock"], ["deepseek", "DeepSeek"], ["llm-evals", "LLM evals"]),
  ...t("lang", ["python", "Python"], ["typescript", "TypeScript"], ["javascript", "JavaScript"], ["go", "Go"], ["php", "PHP"], ["sql", "SQL"], ["bash", "Bash"], ["html", "HTML"], ["css", "CSS"]),
  ...t("backend", ["fastapi", "FastAPI"], ["node", "Node.js"], ["laravel", "Laravel"], ["adianti", "Adianti"], ["gin", "Gin"], ["gorm", "GORM"], ["rest", "REST APIs"], ["openapi", "OpenAPI / Swagger"], ["sse", "SSE"], ["jwt", "JWT"], ["webhooks", "Webhooks"], ["soap", "SOAP"], ["jinja", "Jinja2"], ["apscheduler", "APScheduler"]),
  ...t("frontend", ["react", "React"], ["next", "Next.js"], ["tailwind", "Tailwind CSS"], ["chartjs", "Chart.js"], ["zod", "Zod"], ["playwright", "Playwright / Chromium (PDF)"], ["pwa", "PWA"], ["webpush", "Web Push"], ["rybbit", "Rybbit (analytics)"]),
  ...t("data", ["postgres", "PostgreSQL"], ["mysql", "MySQL"], ["redis", "Redis"], ["phinx", "Phinx"], ["powerbi", "Power BI"]),
  ...t("cloud", ["aws", "AWS"], ["lambda", "Lambda"], ["sqs", "SQS"], ["dynamodb", "DynamoDB"], ["apigw", "API Gateway"], ["s3", "S3"], ["ec2", "EC2"], ["rds", "RDS"], ["vercel", "Vercel"], ["vercel-blob", "Vercel Blob"], ["railway", "Railway"]),
  ...t("devops", ["docker", "Docker"], ["compose", "Docker Compose"], ["gh-actions", "GitHub Actions"], ["ghcr", "GHCR"], ["bitbucket", "Bitbucket Pipelines"], ["nginx", "nginx"], ["linux", "Linux"], ["git", "Git"], ["make", "Makefile"]),
  ...t("quality", ["pytest", "Pytest"], ["ruff", "Ruff"], ["pyright", "Pyright"], ["bruno", "Bruno"]),
  ...t("security", ["xroad", "X-Road"], ["mtls", "mTLS / OCSP"], ["rbac", "RBAC"], ["zabbix", "Zabbix"], ["grafana", "Grafana"], ["glpi", "GLPI"], ["lgpd", "LGPD"]),
];

/* ---------- Contextos: onde cada tecnologia foi usada ---------- */

export type ContextKind = "work" | "live" | "study";
export type Context = { id: string; label: string; kind: ContextKind; href?: string; tech: string[] };

export const contexts: Context[] = [
  {
    id: "myblue",
    label: "MyBlueAI",
    kind: "work",
    tech: ["python", "fastapi", "langchain", "langgraph", "react-agent", "mcp", "rag", "embeddings", "pgvector", "hnsw", "prompt-caching", "llm", "openrouter", "anthropic", "postgres", "redis", "jinja", "chartjs", "docker", "gh-actions", "ghcr", "rbac", "jwt", "sse", "pytest", "ruff", "pyright", "aws", "lambda", "sqs", "dynamodb", "apigw", "s3", "ec2", "rds", "bedrock", "nginx", "rybbit", "deepseek", "webhooks"],
  },
  {
    id: "mplab",
    label: "MP Lab",
    kind: "work",
    tech: ["typescript", "react", "next", "zod", "playwright", "postgres", "s3", "llm", "anthropic", "openrouter", "prompt-caching", "llm-evals", "docker", "gh-actions", "jwt", "rybbit", "tailwind"],
  },
  {
    id: "bluewarning",
    label: "Blue Warning",
    kind: "work",
    tech: ["python", "typescript", "react", "postgres", "gh-actions", "docker", "pwa", "webpush", "apscheduler", "openrouter"],
  },
  {
    id: "mp-erp",
    label: "ERP · CRM · Catálogo",
    kind: "work",
    tech: ["php", "laravel", "adianti", "mysql", "postgres", "phinx", "react", "typescript", "javascript", "rest", "webhooks", "git", "redis", "rds"],
  },
  {
    id: "sicoob-dev",
    label: "Sicoob · Engenharia",
    kind: "work",
    tech: ["typescript", "react", "php", "laravel", "python", "docker", "linux", "mysql", "postgres", "redis", "git", "bitbucket", "sql"],
  },
  {
    id: "sicoob-it",
    label: "Sicoob · TI",
    kind: "work",
    tech: ["linux", "zabbix", "grafana", "glpi", "lgpd", "php", "powerbi", "sql"],
  },
  {
    id: "freelance",
    label: "Freelance",
    kind: "work",
    // Só o que aparece em trabalho de cliente ou repositório.
    tech: ["next", "react", "typescript", "node", "php", "adianti", "mysql", "docker", "compose", "linux", "git", "vercel", "vercel-blob", "railway", "html", "css", "bash"],
  },
  {
    id: "carol",
    label: "Carol Noronha · site",
    kind: "live",
    href: "https://landing-page-carol-noronha-mpcb.vercel.app",
    tech: ["next", "react", "typescript", "tailwind", "vercel", "vercel-blob", "jwt", "zod"],
  },
  {
    id: "goapi",
    label: "API REST em Go",
    kind: "study",
    tech: ["go", "gin", "gorm", "postgres", "compose", "openapi", "bruno", "make"],
  },
  {
    id: "xroad-lab",
    label: "Laboratório X-Road",
    kind: "study",
    tech: ["xroad", "mtls", "rest", "soap", "linux"],
  },
];
