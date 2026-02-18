import React from "react";
import { cn } from "@/lib/utils";

export interface FlowNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  icon: React.ReactNode;
  type: "start" | "ai" | "process" | "output";
  subtext?: string;
  rotatingSubtext?: string[];
}

export interface FlowEdge {
  id: string;
  d: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  delay?: number;
  duration?: number;
}

interface AutomationFlowProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
  viewBox?: string;
  className?: string;
}

const nodeColors: Record<string, string> = {
  start: "#3b82f6",
  ai: "#06b6d4",
  process: "#8b5cf6",
  output: "#10b981",
};

const nodeBg: Record<string, string> = {
  start: "#0c1a2e",
  ai: "#0c1f2e",
  process: "#140c2e",
  output: "#0c2e1e",
};

const AutomationFlow: React.FC<AutomationFlowProps> = ({
  nodes,
  edges,
  viewBox = "0 0 880 350",
  className,
}) => {
  return (
    <svg
      viewBox={viewBox}
      className={cn("w-full h-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="dot-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="ai-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feFlood floodColor="#06b6d4" floodOpacity="0.25" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="shadow" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Edges */}
      {edges.map((edge) => (
        <g key={edge.id}>
          <path
            id={`path-${edge.id}`}
            d={edge.d}
            stroke="#1e3a5f"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="6 4"
            opacity={0.6}
          />
          {edge.label && (
            <text
              x={edge.labelX}
              y={edge.labelY}
              fill="#6b7a8d"
              fontSize="9"
              textAnchor="middle"
              fontFamily="'Space Grotesk', sans-serif"
            >
              {edge.label}
            </text>
          )}
          <circle r="4" fill="#3b82f6" filter="url(#dot-glow)" opacity="0.9">
            <animateMotion
              dur={`${edge.duration || 3}s`}
              repeatCount="indefinite"
              begin={`${edge.delay || 0}s`}
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="linear"
            >
              <mpath href={`#path-${edge.id}`} />
            </animateMotion>
          </circle>
        </g>
      ))}

      {/* Nodes */}
      {nodes.map((node) => {
        const color = nodeColors[node.type];
        const bg = nodeBg[node.type];
        const hasSubtext = node.subtext || node.rotatingSubtext;
        return (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={10}
              fill={bg}
              stroke={color}
              strokeWidth={node.type === "ai" ? 2 : 1.5}
              filter={node.type === "ai" ? "url(#ai-glow)" : undefined}
            />
            <foreignObject
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  gap: hasSubtext ? "1px" : "6px",
                  padding: "0 8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ flexShrink: 0, color, width: 16, height: 16 }}>
                    {node.icon}
                  </div>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#eef1f5",
                      whiteSpace: "nowrap",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: node.type === "ai" ? 600 : 400,
                    }}
                  >
                    {node.label}
                  </span>
                </div>
                {node.subtext && (
                  <span
                    style={{
                      fontSize: "8px",
                      color: "#6b7a8d",
                      whiteSpace: "nowrap",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {node.subtext}
                  </span>
                )}
              </div>
            </foreignObject>

            {/* Rotating subtext below the node */}
            {node.rotatingSubtext && node.rotatingSubtext.length > 0 && (
              <foreignObject
                x={node.x - 10}
                y={node.y + node.h + 2}
                width={node.w + 20}
                height={20}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    overflow: "hidden",
                    height: "100%",
                    alignItems: "center",
                  }}
                >
                  <div className="rotating-subtext-container" style={{ position: "relative", height: 14, width: "100%", textAlign: "center" }}>
                    {node.rotatingSubtext.map((text, i) => (
                      <span
                        key={text}
                        className="rotating-subtext-item"
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          fontSize: "8px",
                          color: "#8b9cb5",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontStyle: "italic",
                          whiteSpace: "nowrap",
                          textAlign: "center",
                          animation: `rotateSubtext ${node.rotatingSubtext!.length * 2.5}s ${i * 2.5}s infinite`,
                          opacity: 0,
                        }}
                      >
                        {text}
                      </span>
                    ))}
                  </div>
                </div>
              </foreignObject>
            )}

            {/* Pulse ring on AI node */}
            {node.type === "ai" && (
              <rect
                x={node.x - 3}
                y={node.y - 3}
                width={node.w + 6}
                height={node.h + 6}
                rx={13}
                fill="none"
                stroke="#06b6d4"
                strokeWidth="1"
                opacity="0.3"
              >
                <animate
                  attributeName="opacity"
                  values="0.3;0.1;0.3"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </rect>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export default AutomationFlow;
