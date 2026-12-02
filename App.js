function useHash() {
  const [hash, setHash] = React.useState(window.location.hash || "#/");
  React.useEffect(() => {
    const onChange = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return hash;
}

function App() {
  const hash = useHash();
  const match = hash.match(/^#\/station\/(.+)$/);
  if (match) return <Detail id={match[1]} />;
  if (hash === "#/stations") return <Catalog />;
  return <Home />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);