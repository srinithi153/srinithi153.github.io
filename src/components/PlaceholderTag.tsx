/** Marks stand-in content so it can't be mistaken for real work. Controlled by `placeholder: true` in the data file. */
export function PlaceholderTag() {
  return <span className="bg-paper px-1.5 py-0.5 text-xs leading-none font-semibold text-ink">Placeholder</span>;
}
