import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="120"
      height="30"
      {...props}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))' }} />
        </linearGradient>
      </defs>
      <g className="fill-primary">
        <path d="M22.2,35.5l-8.5-8.5-1.7,1.7,5.5,5.5H0v2.5H17.5l-5.5,5.5,1.7,1.7,8.5-8.5c.7-.7.7-1.8,0-2.4Z" />
        <path d="M11.8,11.8c.7-.7,1.8-.7,2.4,0l8.5,8.5c.7.7.7,1.8,0,2.4l-8.5,8.5-1.7-1.7,5.5-5.5H4.2v-2.5h15.3l-5.5-5.5-1.7-1.7Z" />
      </g>
      <text
        x="40"
        y="34"
        fontFamily="var(--font-poppins), sans-serif"
        fontSize="30"
        fontWeight="bold"
        className="fill-foreground"
      >
        RingkasCepat
      </text>
    </svg>
  );
}
