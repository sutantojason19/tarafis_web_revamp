// /components/icons/GroupAltIcon.jsx
import Image from "next/image";

export function WhiteClockIcon({ className = "", ...props }) {
  return (
    <Image
      src="/white_clock.svg" 
      alt="Group alt icon"
      width={40}
      height={42}
      className={className}
      {...props}
    />
  );
}
