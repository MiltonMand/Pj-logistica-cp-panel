export default function formatMZN(value) {
  const res = value
    ? value.toLocaleString("pt-MZ", {
        style: "currency",
        currency: "MZN",
      })
    : "";

  return res;
}
