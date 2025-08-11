document.addEventListener("DOMContentLoaded", async () => {
  const data = await chrome.storage.local.get(null);
  const list = document.getElementById("time-list");

  // Sort domains by time spent (descending)
  const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]);

  sorted.forEach(([domain, seconds]) => {
    const li = document.createElement("li");
    li.textContent = `${domain} — ${formatTime(seconds)}`;
    list.appendChild(li);
  });
});

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}m ${secs}s`;
}
