/**
 * Boolean checkbox with label.
 * @startingPoint section="Components" subtitle="Checkbox with label" viewport="700x90"
 */
export interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}
