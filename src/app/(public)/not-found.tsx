import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-ja py-16">
      <h1 className="font-serif text-4xl">Page nahi mili</h1>
      <p className="mt-3 text-muted">Home se service choose karein ya consultation book karein.</p>
      <Link href="/" className="btn-primary mt-6">
        Home
      </Link>
    </div>
  );
}
