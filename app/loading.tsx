/** Route-level loading state (streamed while server components load). */
export default function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center" role="status" aria-label="Loading">
      <span className="h-12 w-12 animate-spin rounded-full border-4 border-saffron border-t-transparent" />
    </div>
  );
}
