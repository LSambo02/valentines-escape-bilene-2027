import type { SVGProps } from "react";

export type CapabilityIconName =
  | "decor"
  | "sound"
  | "lighting"
  | "boat"
  | "stay"
  | "partners"
  | "tableware"
  | "treats";

export function CapabilityIcon({ name, ...props }: SVGProps<SVGSVGElement> & { name: CapabilityIconName }) {
  const artwork = {
    decor: <><path d="M9 3h6" /><path d="M10 3c0 2-1.5 3.5-1.5 7.5C8.5 15 10 18 12 21c2-3 3.5-6 3.5-10.5C15.5 6.5 14 5 14 3" /><path d="M7.5 21h9" /></>,
    sound: <><path d="M6 4v16M12 4v16M18 4v16" /><circle cx="6" cy="9" r="2" /><circle cx="12" cy="15" r="2" /><circle cx="18" cy="8" r="2" /></>,
    lighting: <><path d="M7 4h10" /><path d="M12 4v3" /><path d="m9 8 6-1 2.5 5.5-5.5 3-4-4Z" /><path d="m15.5 15.5 1.5 2M12.5 17l.5 2.5M18 13l2 1" /></>,
    boat: <><path d="m4 14 3-5h8l3 5" /><path d="M2.5 14h19l-3 5H6Z" /><path d="M5 21c1.2-.8 2.4-.8 3.6 0 1.2-.8 2.4-.8 3.6 0 1.2-.8 2.4-.8 3.6 0 1.2-.8 2.4-.8 3.6 0" /></>,
    stay: <><path d="m4 10 8-6 8 6" /><path d="M7 9v10h3" /><circle cx="15.5" cy="14.5" r="2.5" /><path d="m13.7 16.3-3.2 3.2V21h1.7v-1.5h1.6" /></>,
    partners: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="12" r="2.5" /><path d="M8.5 12h7" /></>,
    tableware: <><circle cx="12" cy="12" r="6" /><path d="M3 4v7M5 4v7M4 11v9M20 4v16M18 4v6c0 1.2.8 2 2 2" /></>,
    treats: <><path d="M4 18h16" /><path d="M6 18v-2h12v2" /><path d="M8 16v-2.5a4 4 0 0 1 8 0V16" /><path d="M12 9.5V8" /><path d="M10.5 8h3" /></>,
  } satisfies Record<CapabilityIconName, React.ReactNode>;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {artwork[name]}
    </svg>
  );
}
