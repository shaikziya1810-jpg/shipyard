"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container">
      <div className="error-state">
        <h1>Something went wrong!</h1>
        <p>We couldn&apos;t load this page. Please try again.</p>
        <button className="action-button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}
