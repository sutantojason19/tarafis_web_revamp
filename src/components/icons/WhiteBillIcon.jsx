import Image from "next/image";

export function WhiteBillIcon({ className = "", ...props }) {
  return (
    <Image
      src="/solar_bill.svg" 
      alt="Group alt icon"
      width={40}
      height={42}
      className={className}
      {...props}
    />
  );
}