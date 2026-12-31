const paths = {
  wood: 'M3 9 14 3l6 3-11 6zm0 0v7l6 4 11-7V6M9 12v8m4-8 5-3',
  stone: 'M2 14 7 5l9-2 6 10-6 7H6zm0 0 10 1 4 5m-4-5 4-12',
  food: 'M12 22V7l-2-3 2-3 2 3-2 3m0 6Q5 12 5 6q7 1 7 7m0 6q-7-1-7-6 7 1 7 6m0-6q7-1 7-7-7 1-7 7m0 6q7-1 7-6-7 1-7 6',
  oil: 'M5 4Q12 1 19 4v16q-7 3-14 0zm-1 4h16M4 16h16',
  city: 'M3 21V10L12 3l9 7v11H3m6 0v-8h6v8',
  world: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zm6-3v15m6 3V6',
  military: 'M4 12l8-6 8 6M4 18l8-6 8 6',
  logistics:
    'M2 17V6h12v11H8m6-8h4l4 5v3h-2M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  generals: 'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
  research: 'M8 3h8m-6 0v7L3 21h18l-7-11V3M7 15h10',
  mail: 'M2 5h20v14H2zm0 0 10 9L22 5',
  alliance: 'M12 2 3 5v6q0 7 9 11 9-4 9-11V5zm0 0v20',
};
export function Insignia({ name }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
