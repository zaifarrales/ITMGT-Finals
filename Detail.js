function Detail({ id }) {
  const vm = useDetailViewModel(id);

  return (
    <main>
      <a href="#/stations">← Back to all stations</a>

      {vm.status === "loading" && <p>loading</p>}

      {vm.status === "notfound" && <p>We couldn't find a station with id "{id}".</p>}

      {vm.status === "error" && (
        <div>
          <p>{vm.errorMessage}</p>
          <p>Please try again.</p>
          <button onClick={vm.retry}>Retry</button>
        </div>
      )}

      {vm.status === "ready" && (
        <div>
          <h1>{vm.product.name}</h1>
          <p>Charger type: {vm.product.category}</p>
          <p>SKU: {vm.product.sku}</p>
          <p>₱{vm.product.price} reservation fee</p>
          <p>{vm.product.stock} sockets free</p>
        </div>
      )}
    </main>
  );
}