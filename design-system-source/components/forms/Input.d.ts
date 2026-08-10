/**
 * Single-line text field with label and optional error state.
 * @startingPoint section="Components" subtitle="Text field with label + error state" viewport="700x140"
 */
export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  error?: string;
  disabled?: boolean;
}
