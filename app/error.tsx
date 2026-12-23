"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container">
      <h2>Something went wrong!</h2>
      <p>We are sorry. Please try again.</p>
      <button onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
