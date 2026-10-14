import React from 'react';

export const CropHealthChart: React.FC = () => {
  // SVG points for Mon..Sun
  // Mon: 0.65, Tue: 0.72, Wed: 0.62, Thu: 0.52, Fri: 0.70, Sat: 0.78, Sun: 0.85
  const points = [
    { day: 'Mon', x: 20, y: 70 },
    { day: 'Tue', x: 65, y: 55 },
    { day: 'Wed', x: 115, y: 75 },
    { day: 'Thu', x: 165, y: 95 },
    { day: 'Fri', x: 215, y: 68 },
    { day: 'Sat', x: 265, y: 48 },
    { day: 'Sun', x: 310, y: 35 },
  ];

  const pathD = `M ${points.map((p) => `${p.x} ${p.y}`).join(' L ')}`;
  const areaD = `${pathD} L 310 130 L 20 130 Z`;

  return (
    <div className="w-full">
      <div className="relative h-32 w-full">
        <svg viewBox="0 0 330 140" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ndviGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#16a34a" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Threshold line 0.6 */}
          <line
            x1="15"
            y1="80"
            x2="315"
            y2="80"
            stroke="#e2e8f0"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Area fill */}
          <path d={areaD} fill="url(#ndviGrad)" />

          {/* Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#15803d"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Points */}
          {points.map((p, idx) => (
            <g key={idx}>
              <circle
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="#84cc16"
                stroke="#15803d"
                strokeWidth="2.5"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Days labels */}
      <div className="flex justify-between text-[11px] text-slate-400 font-medium px-2 -mt-1">
        {points.map((p) => (
          <span key={p.day}>{p.day}</span>
        ))}
      </div>
    </div>
  );
};
