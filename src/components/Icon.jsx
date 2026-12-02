const paths = {
  arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
  bag: (
    <>
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </>
  ),
  flower: (
    <>
      <path d="M12 12c-1.6-2-2.6-4.1-1.5-5.7 1-1.3 2.8-1.3 3.8 0 1.1 1.6.1 3.7-2.3 5.7Z" />
      <path d="M12 12c2.4-1 4.7-1.2 5.7.4.8 1.4.1 3-1.5 3.5-1.9.6-3.5-.9-4.2-3.9Z" />
      <path d="M12 12c1.7 2 2.5 4.1 1.3 5.6-1.1 1.3-2.9 1.2-3.8-.2-1-1.7.1-3.7 2.5-5.4Z" />
      <path d="M12 12c-2.5 1-4.8 1-5.7-.7-.7-1.4.1-3 1.7-3.4 1.9-.5 3.4 1 4 4.1Z" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="M12 14v7m0-3c-1.4-1.6-2.9-1.8-4-1.6" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-7 10-16Z" />
      <path d="M4 21c3-5 7-8 12-11" />
    </>
  ),
  location: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  chat: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6a7.5 7.5 0 1 1 17-3.5Z" />
      <path d="M8 11h.01M12 11h.01M16 11h.01" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M12 5v14m-7-7h14" />,
  check: <path d="m5 12 4 4L19 6" />,
};

function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  );
}

export default Icon;
