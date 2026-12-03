import Image from "next/image";
import setsunaIcon from "../../public/images/setsuna.png";

export function Brand({ label, href = "#" }: { label: string; href?: string }) {
  return (
    <a href={href} className="brand" aria-label={label}>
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
