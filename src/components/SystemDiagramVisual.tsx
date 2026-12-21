import React from 'react';

interface SystemDiagramVisualProps {
  variant: 'ongrid' | 'offgrid' | 'commercial' | 'industrial' | 'pump';
  className?: string;
}

export const SystemDiagramVisual: React.FC<SystemDiagramVisualProps> = ({
  variant,
  className = '',
}) => {
  const labels: Record<SystemDiagramVisualProps['variant'], { title: string; subtitle: string; nodes: [string, string, string] }> = {
    ongrid: {
      title: 'On-Grid Solar Architecture',
      subtitle: 'Grid-Synchronized Daytime Generation',
      nodes: ['Solar Array', 'Grid-Tie Inverter', 'Utility & Load'],
    },
    offgrid: {
      title: 'Off-Grid Backup Architecture',
      subtitle: 'Independent Power with Battery Storage',
      nodes: ['Solar Array', 'Hybrid Inverter', 'Battery & Load'],
    },
    commercial: {
      title: 'Commercial Rooftop Grid-Tie',
      subtitle: 'Daytime Business Load Optimization',
      nodes: ['Rooftop PV', '3-Phase Inverter', 'Commercial DB'],
    },
    industrial: {
      title: 'Industrial Solar Project',
      subtitle: 'High-Capacity Three-Phase Architecture',
      nodes: ['Shed PV Array', 'String Inverters', 'Industrial LT Panel'],
    },
    pump: {
      title: 'Agricultural Solar Pump',
      subtitle: 'Direct Solar Drive Irrigation',
      nodes: ['Field Array', 'Pump Controller', 'Irrigation Flow'],
    },
  };

  const config = labels[variant];

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#162B47] via-[#203E63] to-[#0F2038] p-6 text-white ${className}`}
    >
      <svg
        viewBox="0 0 400 220"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="400" height="220" fill={`url(#grid-${variant})`} />
        <circle cx="340" cy="42" r="56" fill="none" stroke="#F2B035" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="340" cy="42" r="22" fill="#F2B035" fillOpacity="0.22" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-wide text-[#F2B035]">
          SYSTEM SCHEMATIC
        </span>
        <span className="font-mono text-[11px] text-white/60">
          {variant.toUpperCase()}
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <div className="grid grid-cols-3 items-center gap-2">
          {config.nodes.map((node, index) => (
            <div key={node} className="relative flex flex-col items-center text-center">
              <div className="flex h-12 w-full items-center justify-center rounded-lg border border-white/20 bg-white/10 px-2 backdrop-blur-xs">
                <span className="font-mono text-[11px] font-medium text-white">
                  {node}
                </span>
              </div>
              {index < 2 && (
                <div
                  aria-hidden="true"
                  className="mt-2 hidden sm:block font-mono text-[10px] text-[#3EC0B2]"
                >
                  Flow {index + 1} →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 border-t border-white/15 pt-3">
        <p className="font-display text-sm font-semibold text-white">{config.title}</p>
        <p className="text-xs text-white/70">{config.subtitle}</p>
      </div>
    </div>
  );
};
