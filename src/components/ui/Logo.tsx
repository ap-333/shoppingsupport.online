import Link from "next/link";
import { businessConfig } from "@/config/business";
import LogoIcon from "./LogoIcon";

export default function Logo() {
  return (
    <Link href="/" aria-label={`${businessConfig.name} home`} className="inline-flex items-center gap-3">
      <LogoIcon size={44} />
      <span className="flex flex-col leading-[1.05] tracking-tight max-[259px]:hidden">
        <span className="text-[19px] font-bold text-fg">Shopping</span>{" "}
        <span className="text-[19px] font-normal text-accent">Support</span>
      </span>
    </Link>
  );
}
