// Small inline SVG icon set keyed by name.
const paths = {
  building: <path d="M4 21V9l8-6 8 6v12M9 21v-8h6v8" />,
  site: <path d="M3 21h18M6 21V8l6-4 6 4v13M10 12h4M10 16h4" />,
  check: <path d="M5 13l4 4L19 7" />,
  ai: (<><circle cx="12" cy="12" r="3" /><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l2.5 2.5M16.5 16.5L19 19M19 5l-2.5 2.5M7.5 16.5L5 19" /></>),
  software: (<><rect x="3" y="4" width="18" height="12" rx="1" /><path d="M8 20h8M12 16v4" /></>),
  shield: <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" />,
  pulse: <path d="M3 12h5l2-6 4 12 2-6h5" />,
  ot: (<><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M12 9v6M9 12h6" /></>),
  instrument: <path d="M12 3v6m0 0a3 3 0 103 3M9 21h6M12 17v4" />,
};

export default function Icon({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      {paths[name] || paths.check}
    </svg>
  );
}
