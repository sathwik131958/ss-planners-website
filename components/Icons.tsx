import type { SVGProps } from "react";

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

type P = SVGProps<SVGSVGElement>;

export const PhoneIcon = (p: P) => (
  <Icon {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></Icon>
);
export const ChatIcon = (p: P) => (
  <Icon {...p}><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21Z" /><path d="M9 10h6M9 13.5h4" /></Icon>
);
export const RupeeIcon = (p: P) => (
  <Icon {...p}><path d="M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l8 6" /></Icon>
);
export const CheckIcon = (p: P) => (
  <Icon {...p}><path d="m4 12 5 5L20 6" /></Icon>
);
export const CrossIcon = (p: P) => (
  <Icon {...p}><path d="M6 6l12 12M18 6 6 18" /></Icon>
);
export const MenuIcon = (p: P) => (
  <Icon {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>
);
export const ImageIcon = (p: P) => (
  <Icon {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-8 9" /></Icon>
);
export const PlayIcon = (p: P) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4V8Z" /></Icon>
);
