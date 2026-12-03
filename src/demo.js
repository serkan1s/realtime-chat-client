// Browser-only portfolio demo: no real accounts, server, or remote messages.
export const demoMode = process.env.REACT_APP_DEMO === 'true';
export const demoUser = { id: 'demo', username: 'Demo', token: 'local-demo' };
export const demoUsers = [
  { id: 1, username: 'Alex', isConnected: true },
  { id: 2, username: 'Sam', isConnected: true },
  { id: 3, username: 'Jordan', isConnected: false },
];
export const demoMessages = [
  { id: 'd1', username: 'Alex', content: 'Welcome to the SAPP portfolio demo!', createdAt: new Date().toISOString() },
  { id: 'd2', username: 'Sam', content: 'Messages in this demo stay in your browser.', createdAt: new Date().toISOString() },
];
export function sendDemoMessage(content) {
  const message = { id: Date.now(), username: demoUser.username, content, createdAt: new Date().toISOString() };
  window.dispatchEvent(new CustomEvent('sapp-demo-message', { detail: message }));
}
