// /components/icons/GroupAltIcon.jsx
import Image from "next/image";

export function WhiteShieldIcon({ className = "", ...props }) {
  return (
    <Image
      src="/solar_shield.svg" 
      alt="Group alt icon"
      width={40}
      height={42}
      className={className}
      {...props}
    />
  );
}
