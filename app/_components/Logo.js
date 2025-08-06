import Link from "next/link";
import Image from "next/image";
import icon  from "@/public/icon.png"
function Logo() {
  return (
    <Link href="/" className="z-10 flex items-center gap-4">
      <Image src={icon} className="size-10" alt="The Wild Oasis logo" />
      <span className="text-xl font-semibold text-primary-100">
        The Wild Oasis
      </span>
    </Link>
  );
}

export default Logo;
