import { fetchProducts } from "./CatalogModel.js";

export function useCatalogViewModel() {
  const { useState, useEffect } = React;
  const [status, setStatus] = useState("loading"); // loading | empty | error | ready
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetchProducts(search)
      .then((data) => {
        if (cancelled) return;
        setRows(data);
        setStatus(data.length === 0 ? "empty" : "ready");
      })
      .catch((e) => {
        if (cancelled) return;
        setErrorMessage(e.message);
        setStatus("error");
      });
    return () => { cancelled = true; };
  }, [search, attempt]);

const products = rows.map((p) => ({ ...p, fullyBooked: p.stock === 0 }));
  return {
    status,
    products,
    search,
    setSearch,
    errorMessage,
    retry: () => setAttempt((n) => n + 1),
  };
}