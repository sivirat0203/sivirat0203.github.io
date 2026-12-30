import type { ProjectVisualKind } from "../data/portfolioData";

interface ProjectVisualProps {
  kind: ProjectVisualKind;
}

/**
 * Custom schematic vector visuals tailored to each engineering concept
 * using exclusively the RCB-inspired red, black, navy, electric blue, white & soft grey palette.
 */
export function ProjectVisual({ kind }: ProjectVisualProps) {
  switch (kind) {
    case "biodiesel":
      return (
        <svg
          viewBox="0 0 320 150"
          className="h-full w-full"
          role="img"
          aria-label="Biodiesel conversion laboratory schematic"
        >
          <rect width="320" height="150" fill="#0B0B0D" />
          <path d="M0 30H320M0 75H320M0 120H320" stroke="#FFFFFF" strokeOpacity="0.05" />
          <path d="M40 0V150M160 0V150M280 0V150" stroke="#FFFFFF" strokeOpacity="0.05" />
          {/* Flask / Reactor */}
          <path
            d="M84 30H108V54L126 98C129 106 123 116 114 116H78C69 116 63 106 66 98L84 54V30Z"
            fill="#171719"
            stroke="#C8102E"
            strokeWidth="2"
          />
          <path d="M71 94H121L116 109C115 111 113 112 110 112H82C79 112 77 111 76 109L71 94Z" fill="#C8102E" fillOpacity="0.45" />
          <circle cx="90" cy="100" r="3" fill="#FFFFFF" />
          <circle cx="103" cy="104" r="2.2" fill="#D71920" />
          {/* Process flow arrow */}
          <path d="M138 75H186" stroke="#1D4ED8" strokeWidth="2.2" strokeDasharray="4 4" />
          <polygon points="186,70 196,75 186,80" fill="#1D4ED8" />
          {/* Hexagonal Ester Molecule */}
          <polygon
            points="232,46 254,58 254,84 232,96 210,84 210,58"
            fill="#14213D"
            fillOpacity="0.55"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.75"
          />
          <polygon
            points="232,55 246,63 246,79 232,87 218,79 218,63"
            fill="none"
            stroke="#D71920"
            strokeWidth="1.5"
          />
          <circle cx="254" cy="58" r="3.5" fill="#D71920" />
          <circle cx="210" cy="84" r="3.5" fill="#1D4ED8" />
          <text x="58" y="136" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            WASTE OIL FEED
          </text>
          <text x="200" y="136" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
            BIODIESEL SYNTHESIS
          </text>
        </svg>
      );

    case "hackathon":
      return (
        <svg
          viewBox="0 0 320 150"
          className="h-full w-full"
          role="img"
          aria-label="Collaborative hackathon network diagram"
        >
          <rect width="320" height="150" fill="#0B0B0D" />
          <circle cx="160" cy="75" r="52" fill="#14213D" fillOpacity="0.35" stroke="#1D4ED8" strokeOpacity="0.4" strokeDasharray="5 4" />
          <circle cx="160" cy="75" r="32" fill="#171719" stroke="#C8102E" strokeWidth="2" />
          <line x1="88" y1="36" x2="136" y2="58" stroke="#A1A1AA" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1="232" y1="36" x2="184" y2="58" stroke="#A1A1AA" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1="88" y1="114" x2="136" y2="92" stroke="#1D4ED8" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="232" y1="114" x2="184" y2="92" stroke="#C8102E" strokeOpacity="0.8" strokeWidth="1.5" />
          <circle cx="84" cy="34" r="10" fill="#171719" stroke="#1D4ED8" strokeWidth="1.75" />
          <circle cx="236" cy="34" r="10" fill="#171719" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.75" />
          <circle cx="84" cy="116" r="10" fill="#171719" stroke="#C8102E" strokeWidth="1.75" />
          <circle cx="236" cy="116" r="10" fill="#171719" stroke="#1D4ED8" strokeWidth="1.75" />
          <text x="160" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="monospace">
            SIH
          </text>
          <text x="160" y="140" textAnchor="middle" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            TEAM IDEATION • NATIONAL CHALLENGE
          </text>
        </svg>
      );

    case "flood-control":
      return (
        <svg
          viewBox="0 0 320 150"
          className="h-full w-full"
          role="img"
          aria-label="Automated flood monitoring and drainage control concept"
        >
          <rect width="320" height="150" fill="#0B0B0D" />
          {/* Basin & water level */}
          <rect x="40" y="42" width="110" height="72" rx="6" fill="#171719" stroke="#A1A1AA" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M42 84 Q70 76 95 84 T148 84 V112 H42 Z" fill="#14213D" />
          <path d="M42 84 Q70 76 95 84 T148 84" fill="none" stroke="#1D4ED8" strokeWidth="2" />
          {/* Sensor pole & alert beacon */}
          <line x1="65" y1="30" x2="65" y2="88" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="65" cy="30" r="4.5" fill="#D71920" />
          <circle cx="65" cy="30" r="9" fill="none" stroke="#D71920" strokeOpacity="0.45" />
          {/* Automated Gate & Drain Pipe */}
          <rect x="150" y="88" width="128" height="18" fill="#171719" stroke="#1D4ED8" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="172" y="64" width="10" height="44" fill="#C8102E" />
          <path d="M196 97 H262" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="262,92 272,97 262,102" fill="#1D4ED8" />
          <text x="195" y="54" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
            AUTO GATE CONTROL
          </text>
          <text x="40" y="136" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            LEVEL TELEMETRY • URBAN DRAINAGE
          </text>
        </svg>
      );

    case "rainwater":
      return (
        <svg
          viewBox="0 0 320 150"
          className="h-full w-full"
          role="img"
          aria-label="Smart rainwater collection, filtration and storage diagram"
        >
          <rect width="320" height="150" fill="#0B0B0D" />
          {/* Rain drops */}
          <line x1="66" y1="20" x2="58" y2="34" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
          <line x1="94" y1="16" x2="86" y2="30" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
          <line x1="122" y1="22" x2="114" y2="36" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          {/* Collector Roof */}
          <polygon points="44,58 94,38 144,58" fill="#171719" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.5" />
          {/* Filtration Chamber */}
          <rect x="156" y="48" width="44" height="62" rx="6" fill="#171719" stroke="#C8102E" strokeWidth="1.75" />
          <line x1="162" y1="68" x2="194" y2="68" stroke="#A1A1AA" strokeDasharray="3 3" />
          <line x1="162" y1="86" x2="194" y2="86" stroke="#1D4ED8" strokeDasharray="3 3" />
          {/* Storage Tank */}
          <rect x="224" y="44" width="56" height="66" rx="8" fill="#14213D" fillOpacity="0.6" stroke="#1D4ED8" strokeWidth="1.75" />
          <rect x="227" y="72" width="50" height="35" rx="4" fill="#1D4ED8" fillOpacity="0.45" />
          <path d="M138 56 H156 M200 84 H224" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.75" />
          <text x="156" y="132" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            COLLECT → FILTER → STORE
          </text>
        </svg>
      );

    case "green-crackers":
      return (
        <svg
          viewBox="0 0 320 150"
          className="h-full w-full"
          role="img"
          aria-label="Pollution-reduced chemical formulation concept"
        >
          <rect width="320" height="150" fill="#0B0B0D" />
          {/* Molecular Lattice */}
          <circle cx="96" cy="72" r="28" fill="#171719" stroke="#C8102E" strokeWidth="1.75" />
          <circle cx="96" cy="72" r="14" fill="#C8102E" fillOpacity="0.25" stroke="#D71920" strokeWidth="1.5" />
          <circle cx="96" cy="72" r="4" fill="#FFFFFF" />
          <line x1="124" y1="72" x2="180" y2="72" stroke="#1D4ED8" strokeWidth="2" />
          <polygon points="180,67 190,72 180,77" fill="#1D4ED8" />
          {/* Reduced Particulate Shield */}
          <rect x="200" y="38" width="76" height="68" rx="10" fill="#14213D" fillOpacity="0.45" stroke="#1D4ED8" strokeWidth="1.75" />
          <line x1="214" y1="58" x2="262" y2="58" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2" />
          <line x1="214" y1="72" x2="248" y2="72" stroke="#D71920" strokeWidth="2.5" />
          <line x1="214" y1="86" x2="236" y2="86" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="64" y="132" fill="#A1A1AA" fontSize="9" fontFamily="monospace">
            CLEANER FORMULATION • LOWER PARTICULATES
          </text>
        </svg>
      );
  }
}
