type DecorProps = {
  className?: string;
  opacity?: number;
};

/** Subtle DNA double helix motif matching the poster's science backdrop. */
export function DnaDecor({ className = "", opacity = 0.22 }: DecorProps) {
  return (
    <svg
      viewBox="0 0 300 420"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      <g transform="rotate(-24 150 210)" strokeLinecap="round">
        <path
          d="M72 0 C 242 80, 58 140, 74 210 C 90 280, 242 330, 72 420"
          stroke="#3aa8b0"
          strokeWidth="13"
          strokeOpacity="0.85"
        />
        <path
          d="M228 0 C 58 80, 242 140, 226 210 C 210 280, 58 330, 228 420"
          stroke="#3aa8b0"
          strokeWidth="13"
          strokeOpacity="0.55"
        />
        <g stroke="#4abac2" strokeWidth="4.5" strokeOpacity="0.7">
          <line x1="94" y1="28" x2="206" y2="34" />
          <line x1="104" y1="66" x2="196" y2="66" />
          <line x1="98" y1="104" x2="202" y2="102" />
          <line x1="114" y1="142" x2="186" y2="140" />
          <line x1="128" y1="178" x2="172" y2="178" />
          <line x1="126" y1="216" x2="174" y2="216" />
          <line x1="112" y1="252" x2="188" y2="252" />
          <line x1="98" y1="292" x2="202" y2="292" />
          <line x1="102" y1="332" x2="198" y2="334" />
          <line x1="94" y1="372" x2="206" y2="376" />
        </g>
      </g>
    </svg>
  );
}

/** Delicate organic molecule line art (benzene-style hexagons & bonds). */
export function MoleculeDecor({ className = "", opacity = 0.16 }: DecorProps) {
  return (
    <svg
      viewBox="0 0 520 260"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      <g stroke="#6cc6cd" strokeWidth="2.2">
        <polygon points="110,56 154,30 198,56 198,106 154,132 110,106" />
        <polygon points="198,56 242,30 286,56 286,106 242,132 198,106" />
        <line x1="118" y1="63" x2="118" y2="99" />
        <line x1="150" y1="43" x2="150" y2="42" />
        <line x1="160" y1="43" x2="186" y2="58" />
        <line x1="206" y1="63" x2="206" y2="99" />
        <line x1="286" y1="56" x2="326" y2="32" />
        <line x1="326" y1="32" x2="368" y2="56" />
        <line x1="368" y1="56" x2="408" y2="32" />
        <line x1="110" y1="106" x2="70" y2="130" />
        <line x1="176" y1="43" x2="178" y2="10" />
        <line x1="184" y1="45" x2="186" y2="12" />
      </g>
      <g fill="#9adce0" fontFamily="Outfit, sans-serif" fontSize="20" fontWeight="600">
        <text x="62" y="146">CH₃</text>
        <text x="168" y="24">CH₃</text>
        <text x="326" y="24">OH</text>
        <text x="414" y="40">O</text>
        <text x="44" y="70">N</text>
        <text x="34" y="210">H₂O</text>
      </g>
    </svg>
  );
}
