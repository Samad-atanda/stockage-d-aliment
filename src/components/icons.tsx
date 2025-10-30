import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 4 13c0-3.3 2.5-6.5 7-8 .5-1 1.5-1 2 0 4.5 1.5 7 4.7 7 8a7 7 0 0 1-7 7Z" />
      <path d="M12 20v-9" />
    </svg>
  ),
};
