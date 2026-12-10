export const orientations = ["landscape", "portrait", "squarish"] as const;
export const colors = [
  "black_and_white",
  "black",
  "white",
  "yellow",
  "orange",
  "red",
  "purple",
  "magenta",
  "green",
  "teal",
  "blue",
] as const;
export const orders = ["relevant", "latest"] as const;
export const pageLimit = 12;
export const pageSize = 12;
export const defaultQuery = "editorial photography";

export function validId(value: string) {
  return /^[a-zA-Z0-9_-]{1,48}$/.test(value);
}

export function normalizeQuery(value: string) {
  return value.trim().replace(/\s+/g, " ").slice(0, 100);
}

function permitted<T extends string>(
  value: string | null,
  values: readonly T[],
) {
  return values.find((item) => item === value);
}

export function filtersFrom(params: Pick<URLSearchParams, "get">) {
  return {
    q: normalizeQuery(params.get("q") ?? ""),
    orientation: permitted(params.get("orientation"), orientations) ?? "",
    color: permitted(params.get("color"), colors) ?? "",
    order: permitted(params.get("order"), orders) ?? "relevant",
  };
}

export type Filters = ReturnType<typeof filtersFrom>;

export function filtersTo(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.orientation) params.set("orientation", filters.orientation);
  if (filters.color) params.set("color", filters.color);
  if (filters.order !== "relevant") params.set("order", filters.order);
  return params;
}
