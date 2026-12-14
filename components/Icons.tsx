/**
 * Minimal inline icon set (stroke icons, 24×24). Inline SVG keeps
 * the bundle tiny and avoids an icon-font dependency.
 */
type P = React.SVGProps<SVGSVGElement>;
const base = (d: React.ReactNode) => (props: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>{d}</svg>
);

export const IconSearch = base(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>);
export const IconHeart = base(<path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9Z" />);
export const IconBag = base(<><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>);
export const IconUser = base(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
export const IconMenu = base(<><path d="M4 8h16" /><path d="M4 16h10" /></>);
export const IconClose = base(<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>);
export const IconArrow = base(<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>);
export const IconArrowUpRight = base(<><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>);
export const IconMoon = base(<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />);
export const IconSun = base(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>);
export const IconPlus = base(<><path d="M12 5v14" /><path d="M5 12h14" /></>);
export const IconMinus = base(<path d="M5 12h14" />);
export const IconStar = (props: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden {...props}><path d="m12 2 3 7 7 .6-5.3 4.6 1.6 7.3L12 17.8 5.7 21.5l1.6-7.3L2 9.6 9 9z" /></svg>
);
export const IconTruck = base(<><path d="M3 6h11v10H3z" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>);
export const IconReturn = base(<><path d="M9 14 4 9l5-5" /><path d="M4 9h11a5 5 0 0 1 0 10h-3" /></>);
export const IconShield = base(<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>);
export const IconChat = base(<path d="M4 5h16v11H8l-4 4V5Z" />);
