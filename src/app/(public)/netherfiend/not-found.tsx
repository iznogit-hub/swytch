import Link from "next/link";

export default function NazarickNotFound() {
  return (
    <div className="nz-wrap">
      <p className="nz-kicker">Missing page</p>
      <h1 className="nz-display">This leaf is blank.</h1>
      <p className="nz-lede">That address is not in the book.</p>
      <Link href="/netherfiend" className="nz-btn">Return to the gates</Link>
    </div>
  );
}
