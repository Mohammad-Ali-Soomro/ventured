import * as React from "react";

interface AgentSparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
}

export function AgentSparkline({
  data,
  width = 96,
  height = 32,
  className = "",
}: AgentSparklineProps) {
  if (!data || data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 4;

  const points = data.map((val, idx) => {
    const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    return { x, y };
  });

  const pathD = points.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, "");

  const lastPoint = points[points.length - 1];

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
      >
        {/* Baseline hairline */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="#0B1220"
          strokeOpacity="0.08"
          strokeWidth="1"
          strokeDasharray="2 2"
        />

        {/* Ink trend line */}
        <path
          d={pathD}
          fill="none"
          stroke="#0B1220"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Intermediate faint dots */}
        {points.slice(0, -1).map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="1.5"
            fill="#0B1220"
            fillOpacity="0.3"
          />
        ))}

        {/* Champagne last point with subtle ring */}
        {lastPoint && (
          <>
            <circle
              cx={lastPoint.x}
              cy={lastPoint.y}
              r="4.5"
              fill="#B08D57"
              fillOpacity="0.25"
            />
            <circle
              cx={lastPoint.x}
              cy={lastPoint.y}
              r="2.5"
              fill="#B08D57"
            />
          </>
        )}
      </svg>
    </div>
  );
}
