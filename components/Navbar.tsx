import Image from "next/image";
import Link from "next/link";
import MobileNav from "./MobileNav";
import { Show, UserButton } from "@clerk/nextjs";

const Navbar = () => {
  return (
    <nav className="flex-between fixed z-50 w-full bg-dark-1 px-6 py-4 lg:px-10">
      <Link href="/" className="flex items-center gap-1">
        <Image
          src="/icons/logo.svg"
          width={32}
          height={32}
          alt="mooZ Logo"
          className="max-sm:size-10"
        />
        <p className="text-[26px] font-extrabold text-white max-sm:hidden">
          mooZ
        </p>
      </Link>

      <div className="flex-between gap-5">
        <Show when="signed-in">
          <UserButton />
        </Show>

        <MobileNav />
      </div>
    </nav>
  );
};

export default Navbar;
