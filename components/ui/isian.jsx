// Tampilan input, select, dan textarea di semua form.
export const kelasInput =
  "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40";

// Satu isian form: label di atas, input di bawah. Prop lain diteruskan ke input.
export function Isian({ label, className = "", ...props }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm font-medium ${className}`}>
      {label}
      <input className={`${kelasInput} font-normal`} {...props} />
    </label>
  );
}