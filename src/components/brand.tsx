import Image from "next/image";
import setsunaIcon from "../../public/images/setsuna.png";

export function Brand({ label }: { label: string }) {
  return (
    <a href="#" className="brand" aria-label={label}>
      <Image
        src={setsunaIcon}
        alt=""
        width={28}
        height={28}
        className="brand-icon"
      />
      <span>setsuna.</span>
    </a>
  );
}
