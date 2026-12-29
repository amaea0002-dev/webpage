"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
/* Approved 30 September mockup, adapted to React. */

// These pages already hold the form this section would point to.
const FORM_PAGES = ["/register-interest", "/invite-only"];

export default function Closing() {
  const pathname = usePathname();
  if (FORM_PAGES.includes(pathname.replace(/\/$/, ""))) return null;
  return (
    <section className="closing shell" aria-label="Register your interest in Amaea">
      <p>
        {"Want to see how Amaea can be "}
        <em>{"your peace of mind"}</em>
        {" while also saving time along the way?"}
      </p>
      <Link className="button" href="/register-interest">
        {"Register your interest"}
      </Link>
    </section>
  );
}
