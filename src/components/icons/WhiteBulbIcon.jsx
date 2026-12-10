// /components/icons/GroupAltIcon.jsx
import Image from "next/image";

export function WhiteBulbIcon({ className = "", ...props }) {
  return (
    <Image
      src="/white_bulb.svg"   // <-- match your actual filename/path
      alt="Group alt icon"
      width={40}
      height={42}
      className={className}
      {...props}
    />
  );
}
