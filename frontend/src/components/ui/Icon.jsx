// Conjunto de ícones do DriveOn: traço de 1.5 em grade de 24px.
const PATHS = {
  'arrow-left': 'M20 12H4m6-6-6 6 6 6',
  'arrow-right': 'M4 12h16m-6-6 6 6-6 6',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-left': 'm15 6-6 6 6 6',
  'chevron-right': 'm9 6 6 6-6 6',
  alert: 'M12 4 2.5 20h19L12 4Zm0 6v4.5m0 3v.1',
  bolt: 'M13 3 5 13.5h6L10 21l9-11h-6.5L13 3Z',
  calculator: 'M6 3h12v18H6V3Zm3 4h6M9 11.5h.1m2.8 0h.1m2.9 0h.1M9 16h.1m2.8 0h.1m2.9 0h.1',
  calendar: 'M4 6h16v14H4V6Zm0 4.5h16M8 3.5V8m8-4.5V8',
  car: 'M3 17v-4.5l2.2-5.7A1.3 1.3 0 0 1 6.4 6h11.2c.5 0 1 .3 1.2.8l2.2 5.7V17H3Zm0-4.5h18M5 17v2.5m14-2.5v2.5M6.8 14.8h1.4m7.6 0h1.4',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  close: 'm6 6 12 12M18 6 6 18',
  file: 'M6 3h8l4 4v14H6V3Zm8 0v4h4M9 12h6m-6 4h6',
  filter: 'M4 7h9m4 0h3M4 17h3m4 0h9M15 5v4M9 15v4',
  fuel: 'M5 20V5.5C5 4.7 5.7 4 6.5 4h6c.8 0 1.5.7 1.5 1.5V20M3.5 20h12M5 10.5h9m0 2h1.5c.8 0 1.5.7 1.5 1.5v2a1.5 1.5 0 0 0 3 0V9l-3-3',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 13.5h3v5H5.5A1.5 1.5 0 0 1 4 17v-3.5Zm16 0h-3v5h1.5A1.5 1.5 0 0 0 20 17v-3.5Zm-1.5 5c0 1.5-1.5 2.5-3.5 2.5h-2',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8m0 3v.1',
  history: 'M4 5v4.5h4.5M4.4 9.5A8 8 0 1 1 4 13.5M12 8v4.5l3 2',
  home: 'm4 11 8-7 8 7v9h-5.5v-5.5h-5V20H4v-9Z',
  lightbulb: 'M9 17.5h6M10 21h4M9 17.5c0-2-3-3.4-3-7a6 6 0 0 1 12 0c0 3.600-3 5-3 7',
  lock: 'M5.500 10.500h13V20h-13v-9.500Zm3 0V8a3.500 3.500 0 0 1 7 0v2.500M12 14v2.500',
  logout: 'M14 4H5v16h9M10 12h10.500m-4-4 4 4-4 4',
  luggage: 'M6 8h12v11H6V8Zm3 0V4h6v4m-5 3.500v4m4-4v4M8.500 19v2m7-2v2',
  menu: 'M4 8h16M4 16h16',
  navigation: 'M20 4 4 11l7 2 2 7 7-16Z',
  parking: 'M4 4h16v16H4V4Zm6 13V7.500h3a3 3 0 0 1 0 6h-3',
  plus: 'M12 5v14M5 12h14',
  reset: 'M4 5v4.500h4.500M4.400 9.500A8 8 0 1 1 4 13.500',
  route: 'M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
  search: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13Zm5-1.500L20.500 20.500',
  sofa: 'M6 11V7.500C6 6.700 6.700 6 7.500 6h9c.8 0 1.500.7 1.500 1.500V11M3 11.500a1.500 1.500 0 0 1 3 0V14h12v-2.500a1.500 1.500 0 0 1 3 0V18H3v-6.500ZM5 18v2m14-2v2',
  tag: 'M4 4h8l8.500 8.500-8 8L4 12V4Zm4 4h.1',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13m-8 4v5.500m4-5.500v5.500',
  user: 'M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500c.5-4 3.500-6 7.500-6s7 2 7.500 6',
  'user-plus': 'M10 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2.500 20.500c.5-4 3.500-6 7.500-6 1.500 0 2.900.3 4 .9M18 14v7m-3.500-3.500h7',
  users: 'M9 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM1.500 20.500c.5-4 3.500-6 7.500-6s7 2 7.500 6M15.500 4a4 4 0 0 1 0 7.200M18 15c2.500.7 4.100 2.500 4.500 5.500',
  wallet: 'M4 6.500h15V20H4V6.500Zm0 0L15 3.500v3M19 11h-4a2.200 2.200 0 0 0 0 4.500h4',
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      className={`icon icon--${name}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
