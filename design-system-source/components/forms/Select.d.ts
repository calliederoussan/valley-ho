/**
 * Single-select dropdown with a custom-styled listbox (not a native <select>).
 * @startingPoint section="Components" subtitle="Dropdown single-select" viewport="700x160"
 */
export interface SelectOption {
  label: string;
  value: string;
}
export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}
