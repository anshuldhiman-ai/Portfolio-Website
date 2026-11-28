export interface Tool {
  id: string;
  name: string;
  category: 'Autonomous Agents' | 'AI-Powered IDEs' | 'Local & Systems';
  tagline: string;
  description: string;
  cliCommand?: string;
  badge: string;
  brandColor: string;
  glowColor: string;
  proficiency: 'Expert' | 'Advanced' | 'Intermediate';
  stats: { label: string; value: string }[];
  features: string[];
}

export const tools: Tool[] = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    category: 'Autonomous Agents',
    tagline: 'Anthropic Autonomous Agentic CLI',
    description: 'Anthropic\'s agentic coding tool that lives directly in the terminal. Executes multi-file refactors, deep codebase research, bash tool use, and automated git workflows directly from shell.',
    cliCommand: 'claude',
    badge: 'Terminal Agent',
    brandColor: '#D97757',
    glowColor: 'rgba(217, 119, 87, 0.45)',
    proficiency: 'Expert',
    stats: [
      { label: 'Context', value: '200K' },
      { label: 'Interface', value: 'Terminal CLI' },
      { label: 'Tool Access', value: 'Bash / Read / Edit' },
    ],
    features: [
      'Autonomous subagent execution & error self-healing',
      'Architectural refactoring across 50+ files simultaneously',
      'Direct git commit synthesis and PR branch management',
      'Sandboxed tool execution with deterministic verifications'
    ]
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'AI-Powered IDEs',
    tagline: 'AI-First Speculative Editor',
    description: 'VS Code fork built specifically for AI collaboration. Uses codebase vector indexing, shadow workspaces, multi-file agentic composer, and instant diffs for maximum engineering velocity.',
    cliCommand: 'cursor .',
    badge: 'AI IDE',
    brandColor: '#22d3ee',
    glowColor: 'rgba(34, 211, 238, 0.45)',
    proficiency: 'Expert',
    stats: [
      { label: 'Index', value: 'Full Codebase' },
      { label: 'Composer', value: 'Multi-File' },
      { label: 'Latency', value: '<250ms' },
    ],
    features: [
      'Context-aware embeddings across full repository tree',
      'Multi-file Agent Composer for automated feature scaffolds',
      'Speculative multi-line code generation and cursor prediction',
      'Integrated terminal and terminal error auto-resolution'
    ]
  },
  {
    id: 'antigravity',
    name: 'Antigravity CLI',
    category: 'Autonomous Agents',
    tagline: 'Google DeepMind Agentic IDE & Runtime',
    description: 'Advanced multi-agent orchestration runtime with built-in subagents, tool sandboxing, scheduled automations, and native code intelligence.',
    cliCommand: 'agy',
    badge: 'Multi-Agent OS',
    brandColor: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.45)',
    proficiency: 'Advanced',
    stats: [
      { label: 'Swarm', value: 'Multi-Agent' },
      { label: 'Sandbox', value: 'Sandboxed CLI' },
      { label: 'Protocol', value: 'Tool Calls' },
    ],
    features: [
      'Multi-agent task delegation and persistent memory board',
      'Sandboxed shell environments with controlled bypass elevation',
      'Headless browser automation and automated UI verification',
      'Custom plugin architecture & dynamic workflow orchestration'
    ]
  },
  {
    id: 'devin',
    name: 'Devin',
    category: 'Autonomous Agents',
    tagline: 'Autonomous AI Software Engineer',
    description: 'Autonomous software engineering agent capable of planning complex milestones, creating its own development environments, executing builds, and diagnosing test failures.',
    cliCommand: 'devin run',
    badge: 'Autonomous SE',
    brandColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    proficiency: 'Advanced',
    stats: [
      { label: 'Benchmark', value: 'SWE-bench' },
      { label: 'Env', value: 'Isolated VM' },
      { label: 'Loop', value: 'End-to-End' },
    ],
    features: [
      'Independent browser & debugger execution inside VM',
      'Long-horizon autonomous planning and task decomposition',
      'End-to-end repository migrations and dependency upgrades',
      'Autonomous unit test generation and verification loops'
    ]
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    category: 'AI-Powered IDEs',
    tagline: 'Cloud Pair Programmer',
    description: 'Industry-standard AI code completion and chat assistant integrated into GitHub workflows, CLI, and IDEs for real-time contextual code generation.',
    cliCommand: 'gh copilot',
    badge: 'Pair Programmer',
    brandColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.45)',
    proficiency: 'Expert',
    stats: [
      { label: 'Integration', value: 'Native GitHub' },
      { label: 'Model', value: 'Claude & GPT' },
      { label: 'Coverage', value: 'Inline + CLI' },
    ],
    features: [
      'Real-time inline code synthesis and docstring generation',
      'GitHub CLI conversational assistant (`gh copilot explain`)',
      'Pull request summary generation and automated code reviews',
      'Enterprise codebase indexing with policy guardrails'
    ]
  },
  {
    id: 'ollama',
    name: 'Ollama & Local LLMs',
    category: 'Local & Systems',
    tagline: 'Private High-Performance Inference',
    description: 'Local runtime for serving open-weights foundation models (Llama 3, DeepSeek-Coder, Qwen 2.5) with GPU quantization, zero cloud latency, and 100% data privacy.',
    cliCommand: 'ollama run deepseek-coder',
    badge: 'Local Runtime',
    brandColor: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.45)',
    proficiency: 'Expert',
    stats: [
      { label: 'Quantization', value: '4-bit / GGUF' },
      { label: 'Latency', value: '0ms Network' },
      { label: 'Privacy', value: '100% On-Device' },
    ],
    features: [
      'Zero-data-leakage inference for proprietary repositories',
      'Hardware-accelerated CUDA & Metal tensor execution',
      'REST API server compatible with OpenAI protocol for local agents',
      'Custom modelfiles with tuned system prompts and temperature'
    ]
  }
];

export const toolCategories = [
  'All Tools',
  'Autonomous Agents',
  'AI-Powered IDEs',
  'Local & Systems'
] as const;
