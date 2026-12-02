function Catalog() {
  const vm = useCatalogViewModel();

  return (
    <main>
      <a href="#/">← Home</a>
      <h1>All stations</h1>
      <input
        type="search"
        placeholder="Search stations"
        value={vm.search}
        onChange={(e) => vm.setSearch(e.target.value)}
      />

      {vm.status === "loading" && <p>Loading...finding stations...</p>}

      {vm.status === "empty" && <p>Sorry, we couldn't find any stations matching "{vm.search}".</p>}

      {vm.status === "error" && (
        <div>
          <p>{vm.errorMessage}</p>
          <p>Please try again.</p>
          <button onClick={vm.retry}>Retry</button>
        </div>
      )}

      {vm.status === "ready" && (
        <ul>
          {vm.products.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> ({p.category})
              <div>₱{p.price} reservation fee · {p.stock} free</div>
              {p.fullyBooked ? (
                 <button disabled>Fully booked</button>
                ) : (
                <a className="button" href={`#/station/${p.id}`}>View</a>
                )}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

