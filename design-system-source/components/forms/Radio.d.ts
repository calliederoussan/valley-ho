/**
 * Single radio option; group several with the same name and manage the
 * selected value in the parent.
 * @startingPoint section="Components" subtitle="Radio option with label" viewport="700x90"
 */
export interface RadioProps {
  checked?: boolean;
  onChange?: () => void;
  label?: React.ReactNode;
  name?: string;
  disabled?: boolean;
}
