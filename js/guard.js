// If another site loads this page inside a frame, hide it, so nothing on it can be clicked under a disguise.
if (window.top !== window.self) {
  document.documentElement.style.visibility = 'hidden';
  try { window.top.location = window.self.location.href; } catch (e) {}
}
