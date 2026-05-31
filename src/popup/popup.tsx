import { useState, useEffect } from 'react';

const App = () => {
  const [enabled, setEnabled] = useState<boolean>(true);

  useEffect(() => {
    chrome.storage.local.get(['enabled'], (result) => {
      setEnabled(result.enabled !== false);
    });
  }, []);

  const toggle = () => {
    const newState = !enabled;
    chrome.storage.local.set({ enabled: newState });
    setEnabled(newState);
  };

  return (
    <div style={{ width: 250, padding: 16 }}>
      <h3>Form Tracker</h3>
      <p>Status: {enabled ? 'ON' : 'OFF'}</p>
      <button onClick={toggle}>
        {enabled ? 'Disable Tracking' : 'Enable Tracking'}
      </button>
    </div>
  );
};

import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById('root')!);
root.render(<App />);