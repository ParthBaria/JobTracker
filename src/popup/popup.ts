document.getElementById('change-color').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab.id) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        document.body.style.backgroundColor =
          document.body.style.backgroundColor === 'lightblue' ? '' : 'lightblue';
      }
    });
  }
});