/**
 * On/off toggle for settings and preferences.
 * @startingPoint section="Components" subtitle="On/off toggle" viewport="700x90"
 */
export interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}
