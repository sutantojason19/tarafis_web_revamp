import Image from "next/image";
import Link from "next/link";

import { auth } from "@/auth";
import AuthButton from "../Authbutton/Authbutton";
import MobileMenu from "./MobileMenu";

export default async function Navbar() {
  const session = await auth();

  return (
    <header className="relative z-50 w-full bg-black">

      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10">

        {/* Left: Logo */}
        <div className="flex shrink-0 items-center">
          <Link href="/">
            <Image
              src="/tarafis_logo.png"
              alt="Tarafis logo"
              width={110}
              height={32}
              className="w-[100px] sm:w-[110px] h-auto"
              priority
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        {/* OLD: flex items-center gap-8 ... */}

        <ul className="hidden xl:flex items-center gap-6 2xl:gap-8 text-sm font-medium text-white whitespace-nowrap">

          <li>
            <Link href="/" className="hover:opacity-80">
              Home
            </Link>
          </li>

          <li>
            <Link href="/about" className="hover:opacity-80">
              About Us
            </Link>
          </li>

          {/* Products Dropdown */}
          <li className="relative group">
            <button
              type="button"
              className="flex items-center gap-1 hover:opacity-80"
            >
              Products

              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </button>

            <ul
              className="
                absolute left-0 top-full
                hidden group-hover:flex
                group-focus-within:flex
                flex-col
                bg-white text-black
                rounded-md shadow-lg
                w-44 py-2 z-50
              "
            >
              <li>
                <Link
                  href="/consumables"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Consumables
                </Link>
              </li>

              <li>
                <Link
                  href="/equipment"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Equipment
                </Link>
              </li>

              <li>
                <Link
                  href="/license"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  License Holding
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <Link href="/events" className="hover:opacity-80">
              Events
            </Link>
          </li>

          <li>
            <Link href="/careers" className="hover:opacity-80">
              Careers
            </Link>
          </li>

          <li>
            <Link href="/contacts" className="hover:opacity-80">
              Contact Us
            </Link>
          </li>

          {/* Desktop Login / Logout */}
          <li>
            <AuthButton user={session?.user ?? null} />
          </li>
        </ul>

        {/* Mobile and Tablet Navigation */}
        <MobileMenu>
          <AuthButton user={session?.user ?? null} />
        </MobileMenu>

      </nav>
    </header>
  );
}
