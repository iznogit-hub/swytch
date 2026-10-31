"use client";

import Link from "next/link";
import { useState } from "react";

export function AccountMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="st-account">
      <button type="button" className="st-icon-btn" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((value) => !value)}>
        Account
      </button>
      {open ? (
        <nav className="st-account-menu" aria-label="Account">
          <Link href="/sign-in" onClick={() => setOpen(false)}>
            Sign in
          </Link>
          <Link href="/account" onClick={() => setOpen(false)}>
            Your account
          </Link>
          <Link href="/checkout" onClick={() => setOpen(false)}>
            Checkout
          </Link>
          <Link href="/cart" onClick={() => setOpen(false)}>
            Cart
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
