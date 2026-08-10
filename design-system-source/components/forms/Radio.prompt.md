Radio — one option in a mutually-exclusive group.

```jsx
<Radio name="plan" checked={plan==='monthly'} onChange={() => setPlan('monthly')} label="Monthly" />
<Radio name="plan" checked={plan==='annual'} onChange={() => setPlan('annual')} label="Annual" />
```
