"use client";
/** Route-level error boundary with a retry button. */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="container grid min-h-[70vh] place-items-center pt-24 text-center">
      <div>
        <h1 className="h-display text-4xl">Something went wrong</h1>
        <p className="mt-3 opacity-70">An unexpected error occurred. Please try again.</p>
        <button onClick={reset} className="btn-dark mt-6">Try again</button>
      </div>
    </section>
  );
}
