import React from 'react';

interface BrandLogoProps {
  id: string;
  className?: string;
  size?: number;
}

export default function BrandLogo({ id, className = 'w-6 h-6', size = 24 }: BrandLogoProps) {
  switch (id) {
    case 'claude-code':
    case 'claude':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 256 256"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          <path
            fill="#D97757"
            d="m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 38.625l.843 6.092l-4.148 5.379l-4.796-.843l-18.795-26.637l-15.684-21.517l-1.102.778v1.62l1.685 10.434l3.694 22.878l1.426 10.823l.389 7.388l-2.463 6.027l-5.379 2.593l-6.027-2.723l-3.565-7.971l-5.638-34.933l-2.074-13.869h-1.555l-.584 1.555l-6.869 19.897l-13.416 38.822l-4.666 5.379l-6.028-1.556l-3.694-5.379l1.685-6.61l7.324-20.091l10.823-31.11l2.463-7.258l-.583-.973l-1.361.325l-20.934 16.331l-36.035 28.517l-8.49 2.916l-5.185-3.37l.454-6.61l4.86-4.667l25.471-19.508l21.323-16.786l-1.102-1.361z"
          />
        </svg>
      );

    case 'cursor':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          <path
            d="M16 2L3 9.5V22.5L16 30L29 22.5V9.5L16 2Z"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M16 2V30M3 9.5L29 22.5M29 9.5L3 22.5"
            stroke="#22D3EE"
            strokeWidth="1.6"
            strokeLinejoin="round"
            opacity="0.6"
          />
        </svg>
      );

    case 'antigravity':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          <circle cx="16" cy="16" r="13" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="16" cy="16" r="8" stroke="#818CF8" strokeWidth="2.2" />
          <circle cx="16" cy="16" r="3.5" fill="#38BDF8" />
          <line x1="16" y1="3" x2="16" y2="29" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="3" y1="16" x2="29" y2="16" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'devin':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
        >
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
          <path d="M10 11L16 16L10 21" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="18" y="19" width="5" height="2.5" rx="1" fill="#10B981" />
        </svg>
      );

    case 'copilot':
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

    default:
      return (
        <div
          style={{ width: size, height: size }}
          className={`flex items-center justify-center rounded-lg border border-white/20 bg-white/5 font-mono text-xs font-bold text-cyan-300 ${className}`}
        >
          AI
        </div>
      );
  }
}
