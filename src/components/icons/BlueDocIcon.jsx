// /components/icons/GroupAltIcon.jsx
import Image from "next/image";

export function BlueDocIcon({ className = "", ...props }) {
  return (
    <Image
      src="/blue_doc.svg"   // <-- match your actual filename/path
      alt="Group alt icon"
      width={40}
      height={42}
      className={className}
      {...props}
    />
  );
}
