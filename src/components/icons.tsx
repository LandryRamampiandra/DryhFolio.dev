import type { SVGProps } from 'react'

/* ------------------------------------------------------------------ */
/*  Icône Material Symbols Outlined                                    */
/* ------------------------------------------------------------------ */

export function Icon({
  name,
  className = '',
  filled = true,
}: {
  name: string
  className?: string
  filled?: boolean
}) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined select-none leading-none ${className}`}
      style={
        filled ? { fontVariationSettings: '"FILL" 1' } : undefined
      }
    >
      {name}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Petites icônes SVG techniques (liste des compétences)              */
/* ------------------------------------------------------------------ */

type SvgProps = SVGProps<SVGSVGElement>
const common: SvgProps = {
  viewBox: '0 0 24 24',
  className: 'w-4 h-4 text-secondary flex-shrink-0',
  'aria-hidden': true,
}

/* React / atome */
export function ReactIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.5"
        transform="rotate(30 12 12)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.5"
        transform="rotate(90 12 12)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.5"
        transform="rotate(150 12 12)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

/* Code / crochets */
export function BracketsIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M9 5 4 12l5 7M15 5l5 7-5 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* Onde / animations GSAP */
export function WaveIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M2 12c2.2-5 4.4-5 6.6 0s4.4 5 6.7 0 4.5-5 6.7 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* Crayon design */
export function DesignIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M14.5 4.5 19.5 9.5 8 21H3v-5L14.5 4.5zM12.5 6.5l5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* Hexagone Node.js */
export function NodeIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path d="M12 2l9 5.2v10.4L12 22l-9-4.4V7.2L12 2z" fill="currentColor" />
    </svg>
  )
}

/* Couches Python */
export function PythonIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" fill="currentColor" opacity="0.9" />
      <path d="M4 12l8 4.5 8-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 16.5L12 21l8-4.5" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
    </svg>
  )
}

/* Tasse Java */
export function JavaIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M3 18c3-2 5-3.5 5-6 0-1.8-1-3.2-1.5-4.5C7.8 6.2 9 8.5 9 11c0 2.6-2.2 3.8-6 6.5V18zM9 18c3.5-2.1 6.5-4.2 6.5-7.5 0-2.6-1.5-4.7-2.3-6 .5 1.5 1.3 3.1 1.3 5.1 0 2.8-2.5 4.4-5.5 6.7V18z"
        fill="currentColor"
      />
      <path d="M14 8c4-1 7-1 7 1.5 0 2.5-3 3.5-6 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

/* PHP / éléphant */
export function PhpIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M4 6h16v9H4V6zm2 2v5h2.5a1.5 1.5 0 0 0 1.5-1.5V10h-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path d="M8.5 8h1.2l-.8 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M13 8v5M13 8h1.5c1.5 0 2.5.8 2.5 2.5S16 13 14.5 13H13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

/* Mobile */
export function PhoneIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <rect
        x="7"
        y="2.5"
        width="10"
        height="19"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M10 5.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="17.5" r="1.1" fill="currentColor" />
    </svg>
  )
}

/* Desktop / écran */
export function MonitorIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <rect
        x="3"
        y="4"
        width="18"
        height="12"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M9 20h6M12 16v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5 5.5h14v6H5z" fill="currentColor" opacity="0.35" />
    </svg>
  )
}

/* Cloud / offline */
export function OfflineIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M7 18a4.5 4.5 0 0 1-.4-8.98A5.5 5.5 0 0 1 17.5 8.6 4 4 0 0 1 17 18H7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 13.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/* Boîte / package */
export function BoxIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M12 2l8 4v12l-8 4-8-4V6l8-4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M4 6l8 4 8-4M12 10v11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

/* Base de données */
export function DbIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

/* NoSQL / documents */
export function NoSqlIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 9.5v3m4-3v3m4-3v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/* Serveur / stack XAMPP */
export function ServerIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <rect x="4" y="4" width="16" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="13" width="16" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.5 7.5h.01M7.5 16.5h.01" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11 7.5h6M11 16.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/* Agile / sprint */
export function AgileIcon(props: SvgProps) {
  return (
    <svg {...common} {...props}>
      <path
        d="M13 5l-2-2m0 0 2-2m-2 2h5a4 4 0 0 1 4 4M11 19l2 2m0 0-2 2m2-2H8a4 4 0 0 1-4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}