"use client";

import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { useAuth } from "@/lib/context/auth-context";
import { ShelfBadge } from "@/components/nazarick/badge";

interface PortalEvent {
  id: string;
  kind: string;
  title: string;
  detail: string | null;
  guardian: string | null;
  metric: number | null;
  bookExternalId: string | null;
  occurredAt: string;
}

interface PortalBook {
  externalId: string;
  title: string;
  genre: string | null;
  status: string;
}

interface PortalOrder {
  id: string;
  moduleId: string;
  moduleName: string;
  status: string;
  bookExternalId: string | null;
}

export function PortalView() {
  const { user, loading, logout } = useAuth();
  const [books, setBooks] = useState<PortalBook[]>([]);
  const [orders, setOrders] = useState<PortalOrder[]>([]);
  const [events, setEvents] = useState<PortalEvent[]>([]);
  const [role, setRole] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function load(nextUser = user) {
    if (!nextUser) return;
    setBusy(true);
    const token = await nextUser.getIdToken();
    const response = await fetch("/api/nazarick/portal", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const json = await response.json();
    setBusy(false);
    if (!response.ok) {
      setNote(json.error || "The hall could not verify this sign-in.");
      return;
    }
    setRole(json.role);
    setBooks(json.books || []);
    setOrders(json.orders || []);
    setEvents(json.events || []);
    setNote(null);
  }

  async function signIn() {
    setNote(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await load(result.user);
    } catch {
      setNote("Google sign-in was closed. The tester shortcut is not accepted here.");
    }
  }

  return (
    <div className="nz-row">
      <p><ShelfBadge state="coming-soon" /> Reporting for authors is not live yet.</p>
      <p className="nz-lede">
        Sign-in uses Firebase. The role is read from the verified token, not from a cookie. When the guardians write progress, it will appear on this timeline.
      </p>
      {loading ? <p>Opening the book…</p> : null}
      {!loading && !user ? (
        <button type="button" className="nz-btn" onClick={() => void signIn()}>Sign in with Google</button>
      ) : null}
      {user ? (
        <>
          <p className="nz-lede">{user.email} · role {role || "checking"}</p>
          <div className="nz-row">
            <button type="button" className="nz-btn" disabled={busy} onClick={() => void load()}>Refresh</button>
            <button type="button" className="nz-btn ghost" onClick={() => void logout()}>Sign out</button>
          </div>
        </>
      ) : null}
      {note ? <p className="nz-lede">{note}</p> : null}
      {user && books.length === 0 && orders.length === 0 && events.length === 0 ? (
        <div className="nz-empty">
          <p>No books yet. The guardians have not written a page for this account.</p>
        </div>
      ) : null}
      {books.map((book) => (
        <article key={book.externalId} className="nz-card">
          <h2 className="nz-display" style={{ margin: 0 }}>{book.title}</h2>
          <p className="nz-lede">{book.genre || "Genre unset"} · {book.status}</p>
          <ul>
            {orders.filter((order) => order.bookExternalId === book.externalId).map((order) => (
              <li key={order.id}>{order.moduleName} · {order.status}</li>
            ))}
          </ul>
        </article>
      ))}
      {events.length > 0 ? (
        <div className="nz-timeline">
          {events.map((event) => (
            <article key={event.id}>
              <p className="nz-kicker">{event.guardian || event.kind}</p>
              <h3 className="nz-display" style={{ margin: 0 }}>{event.title}</h3>
              <p className="nz-lede">{event.detail}{event.metric != null ? ` · ${event.metric}` : ""}</p>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
