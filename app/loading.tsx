
export default function Loading() {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-4">
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
        <div className="absolute h-8 w-8 animate-pulse rounded-full bg-primary/10" />
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          Loading...
        </h3>
        <p className="text-sm text-muted-foreground">
          Please wait while we fetch your data.
        </p>
      </div>
    </div>
  );
}