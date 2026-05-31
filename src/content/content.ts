// This runs on every page
console.log('Content script loaded on:', window.location.href);

// Send a test message to background
chrome.runtime.sendMessage({ type: 'GREETING', text: 'Hi from content script' }, (response) => {
  if (chrome.runtime.lastError) {
    // Handle error (e.g., background not ready)
    return;
  }
  console.log('Background replied:', response.reply);
});