"use client";
import React, { useEffect, useState, memo } from "react";

// --- Type Definitions ---
type IconType =
  | "chatgpt"
  | "javascript"
  | "typescript"
  | "n8n"
  | "zapier"
  | "apollo"
  | "atlassian"
  | "jira";

type GlowColor = "cyan" | "purple";

interface SkillIconProps {
  type: IconType;
}

interface SkillConfig {
  id: string;
  orbitRadius: number;
  size: number;
  speed: number;
  iconType: IconType;
  phaseShift: number;
  glowColor: GlowColor;
  label: string;
}

interface OrbitingSkillProps {
  config: SkillConfig;
  angle: number;
}

interface GlowingOrbitPathProps {
  radius: number;
  glowColor?: GlowColor;
  animationDelay?: number;
}

// --- Real SVG Icon Components ---
const iconComponents: Record<
  IconType,
  { component: () => React.JSX.Element; color: string }
> = {
  chatgpt: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path
          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.5 18.5c-3.5 0-6.5-2-6.5-6.5s3-6.5 6.5-6.5c1.5 0 2.5.5 3.5 1.5l-1.5 1.5c-.5-.5-1-1-2-1-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4c1 0 1.5-.5 2-1l1.5 1.5c-1 1-2 1.5-3.5 1.5zm8 0c-1.5 0-2.5-.5-3.5-1.5l1.5-1.5c.5.5 1 1 2 1 2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4c-1 0-1.5.5-2 1l-1.5-1.5c1-1 2-1.5 3.5-1.5 3.5 0 6.5 2 6.5 6.5s-3 6.5-6.5 6.5z"
          fill="#00A67E"
        />
      </svg>
    ),
    color: "#00A67E",
  },
  javascript: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <rect width="24" height="24" fill="#F7DF1E" />
        <path
          d="M22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"
          fill="#323330"
        />
      </svg>
    ),
    color: "#F7DF1E",
  },
  typescript: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <rect width="24" height="24" fill="#3178C6" />
        <path
          d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.252 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 8.804 8.804 0 0 0-1.01-.408 13.807 13.807 0 0 1-1.01-.436c-.3-.13-.566-.28-.797-.452a3.087 3.087 0 0 1-.566-.66 2.046 2.046 0 0 1-.22-.808c0-.43.072-.804.214-1.12.142-.318.345-.59.608-.817.263-.227.582-.407.957-.54.375-.133.8-.2 1.274-.2zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"
          fill="white"
        />
      </svg>
    ),
    color: "#3178C6",
  },
  n8n: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path
          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM8.5 16.5c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5zm7 0c-1.5 0-2.5-1-2.5-2.5s1-2.5 2.5-2.5 2.5 1 2.5 2.5-1 2.5-2.5 2.5z"
          fill="#EA4B4B"
        />
        <circle cx="8.5" cy="14" r="1.5" fill="white" />
        <circle cx="15.5" cy="14" r="1.5" fill="white" />
        <path
          d="M8.5 6c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5zm7 0c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5z"
          fill="#EA4B4B"
        />
        <circle cx="8.5" cy="8.5" r="1.5" fill="white" />
        <circle cx="15.5" cy="8.5" r="1.5" fill="white" />
        <path d="M10 8.5h4v3h-4z" fill="#EA4B4B" />
      </svg>
    ),
    color: "#EA4B4B",
  },
  zapier: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path
          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.5 18.5c-3.5 0-6.5-2-6.5-6.5s3-6.5 6.5-6.5c1.5 0 2.5.5 3.5 1.5l-1.5 1.5c-.5-.5-1-1-2-1-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4c1 0 1.5-.5 2-1l1.5 1.5c-1 1-2 1.5-3.5 1.5zm8 0c-1.5 0-2.5-.5-3.5-1.5l1.5-1.5c.5.5 1 1 2 1 2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4c-1 0-1.5.5-2 1l-1.5-1.5c1-1 2-1.5 3.5-1.5 3.5 0 6.5 2 6.5 6.5s-3 6.5-6.5 6.5z"
          fill="#FF4A00"
        />
        <path d="M12 6l-3 6h6l-3 6 3-6H9l3-6z" fill="white" />
      </svg>
    ),
    color: "#FF4A00",
  },
  apollo: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path
          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.5 18.5c-3.5 0-6.5-2-6.5-6.5s3-6.5 6.5-6.5c1.5 0 2.5.5 3.5 1.5l-1.5 1.5c-.5-.5-1-1-2-1-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4c1 0 1.5-.5 2-1l1.5 1.5c-1 1-2 1.5-3.5 1.5zm8 0c-1.5 0-2.5-.5-3.5-1.5l1.5-1.5c.5.5 1 1 2 1 2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4c-1 0-1.5.5-2 1l-1.5-1.5c1-1 2-1.5 3.5-1.5 3.5 0 6.5 2 6.5 6.5s-3 6.5-6.5 6.5z"
          fill="#171717"
        />
        <path d="M12 6l-3 6h6l-3 6 3-6H9l3-6z" fill="white" />
      </svg>
    ),
    color: "#171717",
  },
  atlassian: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path
          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.5 18.5c-3.5 0-6.5-2-6.5-6.5s3-6.5 6.5-6.5c1.5 0 2.5.5 3.5 1.5l-1.5 1.5c-.5-.5-1-1-2-1-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4c1 0 1.5-.5 2-1l1.5 1.5c-1 1-2 1.5-3.5 1.5zm8 0c-1.5 0-2.5-.5-3.5-1.5l1.5-1.5c.5.5 1 1 2 1 2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4c-1 0-1.5.5-2 1l-1.5-1.5c1-1 2-1.5 3.5-1.5 3.5 0 6.5 2 6.5 6.5s-3 6.5-6.5 6.5z"
          fill="#0052CC"
        />
        <path d="M12 6l-3 6h6l-3 6 3-6H9l3-6z" fill="white" />
      </svg>
    ),
    color: "#0052CC",
  },
  jira: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path
          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.5 18.5c-3.5 0-6.5-2-6.5-6.5s3-6.5 6.5-6.5c1.5 0 2.5.5 3.5 1.5l-1.5 1.5c-.5-.5-1-1-2-1-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4c1 0 1.5-.5 2-1l1.5 1.5c-1 1-2 1.5-3.5 1.5zm8 0c-1.5 0-2.5-.5-3.5-1.5l1.5-1.5c.5.5 1 1 2 1 2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4c-1 0-1.5.5-2 1l-1.5-1.5c1-1 2-1.5 3.5-1.5 3.5 0 6.5 2 6.5 6.5s-3 6.5-6.5 6.5z"
          fill="#0052CC"
        />
        <path d="M12 6l-3 6h6l-3 6 3-6H9l3-6z" fill="white" />
      </svg>
    ),
    color: "#0052CC",
  },
};

// --- Memoized Icon Component ---
const SkillIcon = memo(({ type }: SkillIconProps) => {
  const IconComponent = iconComponents[type]?.component;
  return IconComponent ? <IconComponent /> : null;
});
SkillIcon.displayName = "SkillIcon";

// --- Configuration for the Orbiting Skills ---
const skillsConfig: SkillConfig[] = [
  // Inner Orbit
  {
    id: "chatgpt",
    orbitRadius: 100,
    size: 45,
    speed: 1,
    iconType: "chatgpt",
    phaseShift: 0,
    glowColor: "cyan",
    label: "ChatGPT",
  },
  {
    id: "javascript",
    orbitRadius: 100,
    size: 40,
    speed: 1,
    iconType: "javascript",
    phaseShift: (2 * Math.PI) / 4,
    glowColor: "cyan",
    label: "JavaScript",
  },
  {
    id: "typescript",
    orbitRadius: 100,
    size: 40,
    speed: 1,
    iconType: "typescript",
    phaseShift: (4 * Math.PI) / 4,
    glowColor: "cyan",
    label: "TypeScript",
  },
  {
    id: "n8n",
    orbitRadius: 100,
    size: 45,
    speed: 1,
    iconType: "n8n",
    phaseShift: (6 * Math.PI) / 4,
    glowColor: "cyan",
    label: "N8N",
  },
  // Outer Orbit
  {
    id: "zapier",
    orbitRadius: 180,
    size: 50,
    speed: -0.6,
    iconType: "zapier",
    phaseShift: 0,
    glowColor: "purple",
    label: "Zapier",
  },
  {
    id: "apollo",
    orbitRadius: 180,
    size: 45,
    speed: -0.6,
    iconType: "apollo",
    phaseShift: (2 * Math.PI) / 4,
    glowColor: "purple",
    label: "Apollo",
  },
  {
    id: "atlassian",
    orbitRadius: 180,
    size: 45,
    speed: -0.6,
    iconType: "atlassian",
    phaseShift: (4 * Math.PI) / 4,
    glowColor: "purple",
    label: "Atlassian",
  },
  {
    id: "jira",
    orbitRadius: 180,
    size: 40,
    speed: -0.6,
    iconType: "jira",
    phaseShift: (6 * Math.PI) / 4,
    glowColor: "purple",
    label: "Jira",
  },
];

// --- Memoized Orbiting Skill Component ---
const OrbitingSkill = memo(({ config, angle }: OrbitingSkillProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, iconType, label } = config;

  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        zIndex: isHovered ? 20 : 10,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative w-full h-full p-2 bg-gray-800/90 backdrop-blur-sm
          rounded-full flex items-center justify-center
          transition-all duration-300 cursor-pointer
          ${isHovered ? "scale-125 shadow-2xl" : "shadow-lg hover:shadow-xl"}
        `}
        style={{
          boxShadow: isHovered
            ? `0 0 30px ${iconComponents[iconType]?.color}40, 0 0 60px ${iconComponents[iconType]?.color}20`
            : undefined,
        }}
      >
        <SkillIcon type={iconType} />
        {isHovered && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900/95 backdrop-blur-sm rounded text-xs text-white whitespace-nowrap pointer-events-none">
            {label}
          </div>
        )}
      </div>
    </div>
  );
});
OrbitingSkill.displayName = "OrbitingSkill";

// --- Optimized Orbit Path Component ---
const GlowingOrbitPath = memo(
  ({
    radius,
    glowColor = "cyan",
    animationDelay = 0,
  }: GlowingOrbitPathProps) => {
    const glowColors = {
      cyan: {
        primary: "rgba(6, 182, 212, 0.4)",
        secondary: "rgba(6, 182, 212, 0.2)",
        border: "rgba(6, 182, 212, 0.3)",
      },
      purple: {
        primary: "rgba(147, 51, 234, 0.4)",
        secondary: "rgba(147, 51, 234, 0.2)",
        border: "rgba(147, 51, 234, 0.3)",
      },
    };

    const colors = glowColors[glowColor] || glowColors.cyan;

    return (
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: `${radius * 2}px`,
          height: `${radius * 2}px`,
          animationDelay: `${animationDelay}s`,
        }}
      >
        {/* Glowing background */}
        <div
          className="absolute inset-0 rounded-full animate-pulse"
          style={{
            background: `radial-gradient(circle, transparent 30%, ${colors.secondary} 70%, ${colors.primary} 100%)`,
            boxShadow: `0 0 60px ${colors.primary}, inset 0 0 60px ${colors.secondary}`,
            animation: "pulse 4s ease-in-out infinite",
            animationDelay: `${animationDelay}s`,
          }}
        />

        {/* Static ring for depth */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            border: `1px solid ${colors.border}`,
            boxShadow: `inset 0 0 20px ${colors.secondary}`,
          }}
        />
      </div>
    );
  }
);
GlowingOrbitPath.displayName = "GlowingOrbitPath";

// --- Main App Component ---
export default function OrbitingSkills() {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setTime((prevTime) => prevTime + deltaTime);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const orbitConfigs: Array<{
    radius: number;
    glowColor: GlowColor;
    delay: number;
  }> = [
    { radius: 100, glowColor: "cyan", delay: 0 },
    { radius: 180, glowColor: "purple", delay: 1.5 },
  ];

  return (
    <main className="w-full flex items-center justify-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #374151 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, #4B5563 0%, transparent 50%)`,
          }}
        />
      </div>

      <div
        className="relative w-[calc(100vw-40px)] h-[calc(100vw-40px)] md:w-[450px] md:h-[450px] flex items-center justify-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Central "Code" Icon with enhanced glow */}
        <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center z-10 relative shadow-2xl">
          <div className="absolute inset-0 rounded-full bg-cyan-500/30 blur-xl animate-pulse"></div>
          <div
            className="absolute inset-0 rounded-full bg-purple-500/20 blur-2xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div className="relative z-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <defs>
                <linearGradient
                  id="gradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#9333EA" />
                </linearGradient>
              </defs>
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
        </div>

        {/* Render glowing orbit paths */}
        {orbitConfigs.map((config) => (
          <GlowingOrbitPath
            key={`path-${config.radius}`}
            radius={config.radius}
            glowColor={config.glowColor}
            animationDelay={config.delay}
          />
        ))}

        {/* Render orbiting skill icons */}
        {skillsConfig.map((config) => {
          const angle = time * config.speed + (config.phaseShift || 0);
          return (
            <OrbitingSkill key={config.id} config={config} angle={angle} />
          );
        })}
      </div>
    </main>
  );
}
