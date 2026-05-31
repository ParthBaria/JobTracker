// Service worker – runs in the background
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

// Example: listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GREETING') {
    console.log('Content script says:', message.text);
    sendResponse({ reply: 'Hello from background!' });
  }
});