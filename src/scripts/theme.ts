const root = document.documentElement;

function setupToggle(id: string, setting: 'theme' | 'pixel', enabled: string, disabled: string) {
  const button = document.getElementById(id);
  if (!button) return;

  const sync = () => {
    const active = root.dataset[setting] === enabled;
    button.setAttribute('aria-pressed', String(active));
    if (setting === 'theme') {
      button.title = active ? 'Switch to sunset' : 'Switch to night';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', active ? '#1d1915' : '#fdf5e8');
    } else {
      button.querySelector('span')!.textContent = active ? 'Comic mode' : 'Pixel mode';
    }
  };

  sync();
  button.hidden = false;
  button.addEventListener('click', () => {
    const next = root.dataset[setting] === enabled ? disabled : enabled;
    root.dataset[setting] = next;
    sync();
    try {
      localStorage.setItem(setting, next);
    } catch {
      // The controls still work when the browser blocks storage.
    }
  });
}

setupToggle('theme-toggle', 'theme', 'dark', 'light');
setupToggle('art-toggle', 'pixel', 'on', 'off');
