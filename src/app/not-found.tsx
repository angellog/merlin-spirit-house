import Link from "next/link";

export default function NotFound() {
  return (
    <section
      className="flex items-center bg-paper py-[var(--section-gap-s)]"
      style={{ minHeight: "100svh" }}
    >
      <div className="container grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="num mb-6 text-sm text-muted">404</p>
          <h1 className="mb-5">That page is not here</h1>
          <p className="lead mb-8">
            It may have been renamed, or the link may be wrong.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="btn">
              Back to the start
            </Link>
            <Link href="/pricing/" className="link">
              What the work costs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
