const base =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border px-5 font-medium disabled:pointer-events-none disabled:opacity-60";

export const buttonStyles = {
  primary: `${base} border-brand bg-brand text-white hover:border-ink hover:bg-ink`,
  secondary: `${base} border-line bg-surface text-ink hover:border-brand`,
  danger: `${base} border-rejected bg-surface text-rejected hover:bg-rejected hover:text-white`,
};
