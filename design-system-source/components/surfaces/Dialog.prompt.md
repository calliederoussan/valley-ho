Dialog — modal overlay for confirmations and short focused tasks.

```jsx
<Dialog open={isOpen} onClose={() => setOpen(false)} title="Delete field note?"
  footer={<><Button variant="secondary" onClick={close}>Cancel</Button><Button onClick={confirm}>Delete</Button></>}>
  This can't be undone.
</Dialog>
```
