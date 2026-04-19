import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-4 md:px-8 py-4 bg-white">

      {/* Logo */}
      <Link href="/">
        <Image
          src="/logo.png"
          alt="logo"
          width={120}
          height={40}
          className="object-contain"
        />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 text-sm tracking-widest text-[#40342B]">
        <a href="/">Home</a>
        {/* <a href="/new">New Arrivals</a> */}
        <a href="/about">About</a>
        <a href="https://wa.me/916374797220?">Contact</a>
      </div>

      {/* Mobile Menu Icon */}
      <div className="md:hidden text-xl">
        ☰
      </div>

    </nav>
  );
}