import { useState } from 'react';
import { CardScene } from './components/CardScene';

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <main className="app-shell">
      <CardScene open={open} />
      <button className="app-open-toggle" type="button" onClick={() => setOpen((value) => !value)}>
        {open ? 'Close the notebook' : 'Open the notebook'}
      </button>
    </main>
  );
}
