import { useCatalogViewModel } from "./CatalogViewModel.js";

export function useHomeViewModel() {
  const catalog = useCatalogViewModel();
  const featured = catalog.products.filter((p) => !p.fullyBooked).slice(0, 3);
  return {
    status: catalog.status,
    featured,
    errorMessage: catalog.errorMessage,
    retry: catalog.retry,
  };
}