export default function Loading() {
  return (
    <main className="container">
      <div className="loading-state">
        <div className="loading-spinner" aria-label="Loading" />
        <h2>Getting ShipYard ready...</h2>
        <p>Please wait while we load the collection.</p>
      </div>
    </main>
  );
}
