const paths = {
  pulse: "M1 12h5l3-8 5 16 3-8h6",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  settings: "M4 6h5m5 0h6M4 17h10m5 0h1 M9 3h5v6H9z M14 14h5v6h-5z",
  search: "M15 15l6 6 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  book: "M3 4h8l1 2 1-2h8v15h-8l-1 2-1-2H3z M12 6v14",
  layers: "m3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  device: "M3 4h18v13H3z M8 21h8m-4-4v4",
  chevron: "m9 6 6 6-6 6",
};
export function Icon({
  name,
  size = 18,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
