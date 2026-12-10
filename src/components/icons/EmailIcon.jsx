export function EmailIcon({ className = "", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* blue rounded square background */}
      <rect width="24" height="24" rx="4" fill="#2E74B7" />

      {/* white rounded envelope outline */}
      <rect
        x="5.5"
        y="6.5"
        width="13"
        height="11"
        rx="2.5"
        ry="2.5"
        stroke="white"
        strokeWidth="2"
        fill="none"
      />

      {/* inner V line */}
      <path
        d="M7.5 9.5L12 12L16.5 9.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
