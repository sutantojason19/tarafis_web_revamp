// /components/icons/GroupAltIcon.jsx
import Image from "next/image";

export function BlueEyeIcon({ className = "", ...props }) {
  return (
    <Image
      src="/blue_eye.svg"   // <-- match your actual filename/path
      alt="Group alt icon"
      width={40}
      height={42}
      className={className}
      {...props}
    />
  );
}
