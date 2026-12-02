function Home() {
  const vm = useHomeViewModel();

  return (
    <main>
      <h1>WattSpot</h1>
      <p>Reserve your spot. See which Quezon City chargers are free before you drive, and reserve a socket for ₱50.</p>
      <a className="button" href="#/stations">Browse all stations</a>

      <h2>Available now</h2>

      {vm.status === "loading" && <p>Loading featured stations…</p>}

      {vm.status === "empty" && <p>No stations are listed yet.</p>}

      {vm.status === "error" && (
        <div>
          <p>{vm.errorMessage}</p>
          <p>Please try again.</p>
          <button onClick={vm.retry}>Retry</button>
        </div>
      )}

      {vm.status === "ready" && (
        <ul>
          {vm.featured.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> ({p.category})
              <div>{p.stock} free · ₱{p.price} reservation fee</div>
              <a className="button" href={`#/station/${p.id}`}>View</a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}