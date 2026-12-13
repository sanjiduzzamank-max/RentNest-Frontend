
import Link from "next/link";
import { FileQuestion, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] w-full flex-col items-center justify-center px-4 text-center">
      <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted text-muted-foreground shadow-inner">
        <FileQuestion className="h-12 w-12" />
      </div>

      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
        404 Error
      </p>

      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
        Page Not Found
      </h1>

      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Sorry, the page you are looking for doesn’t exist, has been removed, or
        is temporarily unavailable.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/95 active:scale-95"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}