const paths = {
  search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>,
  chevron: <path d="m5 8.5 7 7 7-7" />,
  person: <><circle cx="12" cy="8" r="5" /><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  home: <path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z" />,
  sparkle: <><path d="M10 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor" /><path d="M19 16v5M16.5 18.5h5" /></>,
  external: <><path d="M15 3h6v6M21 3l-11 11" /><path d="M18 14v7H3V6h7" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  warning: <><path d="M12 3 2 20.5h20z" /><path d="M12 10v4.5M12 17.3v.2" /></>,
}

export function Icon({ name, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      {paths[name]}
    </svg>
  )
}
