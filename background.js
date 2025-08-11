let activeDomain = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  await logTime();
  const tab = await chrome.tabs.get(activeInfo.tabId);
  updateActiveTab(tab);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.url) {
    logTime();
    updateActiveTab(tab);
  }
});

function updateActiveTab(tab) {
  try {
    activeDomain = new URL(tab.url).hostname;
    startTime = Date.now();
  } catch (e) {
    activeDomain = null;
  }
}

async function logTime() {
  if (activeDomain && startTime) {
    const duration = (Date.now() - startTime) / 1000; // seconds
    const stored = (await chrome.storage.local.get(activeDomain))[activeDomain] || 0;
    chrome.storage.local.set({ [activeDomain]: stored + duration });
  }
}
