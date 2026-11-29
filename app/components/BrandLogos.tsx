import React from 'react';

interface BrandLogoProps {
  id: string;
  className?: string;
  size?: number;
}

export default function BrandLogo({ id, className = 'w-6 h-6', size = 24 }: BrandLogoProps) {
  const normId = id.toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (normId) {
    // Official Claude Image from user's assets
    case 'claudecode':
    case 'claude':
      return (
        <img
          src="/assets/ai-tools/claude.webp"
          alt="Claude Code"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // Official Antigravity from user's assets
    case 'antigravity':
    case 'antigravitycli':
      return (
        <img
          src="/assets/ai-tools/antigravity.webp"
          alt="Antigravity"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // Official Cursor from user's assets
    case 'cursor':
      return (
        <img
          src="/assets/ai-tools/cursor.svg"
          alt="Cursor"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // Official Devin from user's assets
    case 'devin':
      return (
        <img
          src="/assets/ai-tools/devin.svg"
          alt="Devin"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // Official Codex / ChatGPT from user's assets
    case 'codex':
    case 'chatgpt':
      return (
        <img
          src="/assets/ai-tools/chatgpt-logo.webp"
          alt="Codex"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // GitHub Copilot
    case 'copilot':
    case 'githubcopilot':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="#A855F7"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.164 6.839 9.49.5.09.682-.218.682-.484 0-.236-.009-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.004.07 1.532 1.03 1.532 1.03.892 1.529 2.341 1.087 2.912.831.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .269.18.58.688.482A10.02 10.02 0 0022 12c0-5.523-4.477-10-10-10z" />
        </svg>
      );

    // Ollama
    case 'ollama':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          <path d="M12 2a4 4 0 0 0-4 4v2H7a3 3 0 0 0-3 3v7a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-7a3 3 0 0 0-3-3h-1V6a4 4 0 0 0-4-4z" />
          <circle cx="9" cy="13" r="1" fill="#F59E0B" />
          <circle cx="15" cy="13" r="1" fill="#F59E0B" />
          <path d="M10 17c.5.5 1.5 1 2 1s1.5-.5 2-1" />
        </svg>
      );

    // Python Official Logo
    case 'python':
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
          alt="Python"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // C++ Official Logo
    case 'cpp':
    case 'cplusplus':
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg"
          alt="C++"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // C Official Logo
    case 'c':
      return (
        <img
          src="/assets/platforms/c.svg"
          alt="C"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // PyTorch Official Logo
    case 'pytorch':
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg"
          alt="PyTorch"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // OpenCV
    case 'opencv':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          <circle cx="12" cy="6" r="3.5" fill="#EA3323" stroke="#FFF" strokeWidth="0.8" />
          <circle cx="6.5" cy="16" r="3.5" fill="#4B9CD3" stroke="#FFF" strokeWidth="0.8" />
          <circle cx="17.5" cy="16" r="3.5" fill="#43B02A" stroke="#FFF" strokeWidth="0.8" />
        </svg>
      );

    // Docker Official Logo
    case 'docker':
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"
          alt="Docker"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // React Official Logo
    case 'react':
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
          alt="React"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // FastApi Official Logo
    case 'fastapi':
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg"
          alt="FastAPI"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // MongoDB Official Logo
    case 'mongodb':
    case 'mongo':
      return (
        <img
          src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
          alt="MongoDB"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // GitHub Official Logo
    case 'git':
    case 'github':
      return (
        <img
          src="/assets/social/github.svg"
          alt="GitHub"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // LeetCode Logo
    case 'leetcode':
      return (
        <img
          src="/assets/platforms/Leetcode.png"
          alt="LeetCode"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // HackerRank Logo
    case 'hackerrank':
      return (
        <img
          src="/assets/platforms/hackerrank.png"
          alt="HackerRank"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    // LinkedIn Logo
    case 'linkedin':
      return (
        <img
          src="/assets/social/linkedin.svg"
          alt="LinkedIn"
          width={size}
          height={size}
          className={`object-contain ${className}`}
        />
      );

    default:
      return (
        <div
          style={{ width: size, height: size }}
          className={`flex items-center justify-center rounded-lg border border-white/20 bg-white/5 font-mono text-[10px] font-bold text-cyan-300 ${className}`}
        >
          {id.slice(0, 3).toUpperCase()}
        </div>
      );
  }
}
