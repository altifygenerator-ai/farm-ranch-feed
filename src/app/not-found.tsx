import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-shell py-20">
      <div className="panel rounded-[2rem] p-8">
        <h1 className="text-3xl font-black">Page not found</h1>
        <p className="mt-4 text-white/70">That page does not exist yet.</p>
        <Link href="/" className="btn-primary mt-6 w-fit">
          Go home
        </Link>
      </div>
    </div>
  );
}
