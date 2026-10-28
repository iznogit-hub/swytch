import Link from "next/link";
import { subscribeNetherfiend } from "@/lib/campaign/actions";

const RESULT: Record<string, string> = {
  unconfirmed: "Check your inbox to confirm. No letter follows until you confirm.",
  error: "The email or the consent could not be read.",
  slow: "Too many attempts from this connection. Wait a little, then try again.",
  soon: "The letter list is opening soon.",
  failed: "The list desk did not take the address. The book is still free to download.",
};

export function NetherfiendSubscribe({
  open,
  result,
  returnTo,
}: {
  open: boolean;
  result?: string;
  returnTo: "book" | "page" | "letters";
}) {
  const note = result ? RESULT[result] : "";
  return (
    <div>
      <p className="ls-kicker">Letters</p>
      <h2 id="letters">Ask for the Netherfiend letter.</h2>
      <p className="ls-lede">
        This list is separate from the download. The EPUB and the PDF stay free, with no email and no sign-in.
      </p>
      {note ? (
        <p className="ls-alert" role="status">
          {note}
        </p>
      ) : null}
      {open ? (
        <form action={subscribeNetherfiend} className="ls-form">
          <label className="ls-hp">
            Company
            <input name="company" type="text" tabIndex={-1} autoComplete="off" />
          </label>
          <input type="hidden" name="return" value={returnTo} />
          <label>
            First name <span className="ls-note">optional</span>
            <input name="firstName" type="text" autoComplete="given-name" maxLength={80} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={200} />
          </label>
          <label className="ls-check">
            <input type="checkbox" name="consent" required />
            <span>
              Send me letters from loyalties.space about Netherfiend. A confirmation comes first. I can unsubscribe from any letter. This is not required to download the book.{" "}
              <Link href="/privacy">Privacy policy</Link>
            </span>
          </label>
          <button className="ls-btn" type="submit">
            Request the letter
          </button>
        </form>
      ) : (
        <p className="ls-notice">The letter list is opening soon. The free book does not wait on it.</p>
      )}
    </div>
  );
}
