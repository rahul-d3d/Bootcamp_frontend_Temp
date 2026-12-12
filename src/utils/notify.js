export function notify(message, type = 'success') {
  window.dispatchEvent(new CustomEvent('cems:notice', { detail: { message, type } }));
}
