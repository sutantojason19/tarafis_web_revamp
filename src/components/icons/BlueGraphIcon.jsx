// /components/icons/GroupAltIcon.jsx
import Image from "next/image";

export function BlueGraphIcon({ className = "", ...props }) {
  return (
    <Image
      src="/blue_graph_2.png"   // <-- match your actual filename/path
      alt="Group alt icon"
      width={70}
      height={70}
      className={className}
      {...props}
    />
  );
}