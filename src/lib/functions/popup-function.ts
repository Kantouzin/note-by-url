export async function getCurrentHostname(): Promise<string | null> {
  return new Promise((resolve) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const currentUrl = tabs[0]?.url;
      if (!currentUrl) { return resolve(null); }

      try {
        const url = new URL(currentUrl);
        return resolve(url.hostname);
      } catch {
        return resolve(null);
      }
    });
  });
}

export async function loadNote(hostname: string | null): Promise<string> {
  if (!hostname) { return ''; }

  const result = await chrome.storage.local.get(hostname);
  return result[hostname] ?? '';
}

export async function saveNote(hostname: string | null, note: string): Promise<void> {
  if (!hostname) { return; }

  await chrome.storage.local.set({ [hostname]: note });
}
