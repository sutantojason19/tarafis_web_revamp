"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

import LoginModal from "../LoginModal/LoginModal";

export default function AuthButton({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm">
          {user.name}
        </span>

        <button
          onClick={async () => {
            await signOut({ redirect: false });
            router.refresh();
          }}
          className="rounded-lg border px-4 py-2"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        Staff Login
      </button>

      <LoginModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}