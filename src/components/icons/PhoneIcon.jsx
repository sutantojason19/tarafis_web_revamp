export function PhoneIcon({ className = "", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Blue rounded rectangle background */}
      <rect width="24" height="24" rx="4" fill="#2E74B7" />

      {/* Larger centered handset */}
      <path
        d="M9 7.25C9.3 6.95 9.7 6.75 10.1 6.75H11c.4 0 .8.25 1 .63l.7 1.6c.15.35.07.77-.2 1.05l-.6.6c.9 1.4 2 2.5 3.4 3.4l.6-.6c.28-.28.7-.36 1.05-.2l1.6.7c.38.17.63.54.63.96v1.1C18.6 17 18.1 17.5 17.5 17.5C13.5 17.5 9.5 13.5 8.4 9.3C8.3 8.7 8.5 8.16 9 7.75V7.25Z"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        transform="translate(10 12) scale(1) translate(-12 -12)"
      />
    </svg>
  );
}
