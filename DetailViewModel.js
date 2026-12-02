import { fetchProduct } from "./DetailModel.js";

export function useDetailViewModel(id) {
  const { useState, useEffect } = React;
  const [status, setStatus] = useState("loading"); 
  const [product, setProduct] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetchProduct(id)
      .then((rows) => {
        if (cancelled) return;
        if (rows.length === 0) { setStatus("notfound"); return; }
        setProduct(rows[0]);
        setStatus("ready");
      })
      .catch((e) => {
        if (cancelled) return;
        setErrorMessage(e.message);
        setStatus("error");
      });
    return () => { cancelled = true; };
  }, [id, attempt]);

  return { status, product, errorMessage, retry: () => setAttempt((n) => n + 1) };
}