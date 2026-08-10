/**
 * Underline-style tab navigation for switching between views within a page.
 * @startingPoint section="Components" subtitle="Underline tab navigation" viewport="700x90"
 */
export interface TabItem {
  label: string;
  value: string;
}
export interface TabsProps {
  tabs: TabItem[];
  value: string;
  onChange?: (value: string) => void;
}
