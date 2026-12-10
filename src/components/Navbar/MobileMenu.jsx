"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MobileMenu({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const pathname = usePathname();

  // Close menu when navigating to another page
  useEffect(() => {
    setIsOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  // Close menu when pressing Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    setProductsOpen(false);
  }

  function toggleMenu() {
    if (isOpen) {
      closeMenu();
    } else {
      setIsOpen(true);
    }
  }

  const linkClass = `
    block w-full px-4 py-3
    text-sm font-medium text-white
    rounded-md hover:bg-zinc-800
    transition-colors
  `;

  return (
    <div className="xl:hidden">

      {/* Hamburger Button */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="
          flex h-11 w-11
          items-center justify-center
          rounded-md text-white
          hover:bg-zinc-800
          transition-colors
        "
      >
        {isOpen ? (
          // Close Icon
          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        ) : (
          // Hamburger Icon
          <svg
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="
            absolute left-0 right-0 top-full
            w-full
            bg-black text-white
            border-t border-zinc-800
            shadow-lg
            max-h-[calc(100dvh-4rem)]
            overflow-y-auto
            z-50
          "
        >
          <ul className="flex flex-col gap-1 px-4 py-4">

            <li>
              <Link
                href="/"
                onClick={closeMenu}
                className={linkClass}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                onClick={closeMenu}
                className={linkClass}
              >
                About Us
              </Link>
            </li>

            {/* Mobile Products Dropdown */}
            <li>
              <button
                type="button"
                onClick={() => setProductsOpen(!productsOpen)}
                aria-expanded={productsOpen}
                aria-controls="mobile-products"
                className="
                  flex w-full items-center justify-between
                  px-4 py-3
                  text-sm font-medium text-white
                  rounded-md hover:bg-zinc-800
                  transition-colors
                "
              >
                Products

                <svg
                  className={`h-5 w-5 transition-transform ${
                    productsOpen ? "rotate-180" : ""
                  }`}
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

              {productsOpen && (
                <ul
                  id="mobile-products"
                  className="mx-4 mt-1 rounded-md bg-zinc-900 p-2"
                >
                  <li>
                    <Link
                      href="/consumables"
                      onClick={closeMenu}
                      className={linkClass}
                    >
                      Consumables
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/equipment"
                      onClick={closeMenu}
                      className={linkClass}
                    >
                      Equipment
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/license"
                      onClick={closeMenu}
                      className={linkClass}
                    >
                      License Holding
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link
                href="/events"
                onClick={closeMenu}
                className={linkClass}
              >
                Events
              </Link>
            </li>

            <li>
              <Link
                href="/careers"
                onClick={closeMenu}
                className={linkClass}
              >
                Careers
              </Link>
            </li>

            <li>
              <Link
                href="/contacts"
                onClick={closeMenu}
                className={linkClass}
              >
                Contact Us
              </Link>
            </li>

            {/* Mobile Login / Logout */}
            <li className="mt-3 border-t border-zinc-800 px-4 pt-4">
              {children}
            </li>

          </ul>
        </div>
      )}
    </div>
  );
}