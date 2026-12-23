const VISIBLE_MS = 4000;
const LEAVE_MS = 300;

/** Shows a short message in the corner and reads it aloud to screen readers. */
export function showNotice(message: string): void {
  const notice = document.createElement('div');
  notice.className = 'notice';
  notice.setAttribute('role', 'alert');
  notice.textContent = message;
  document.body.append(notice);
  setTimeout(() => {
    notice.classList.add('notice--leaving');
    setTimeout(() => notice.remove(), LEAVE_MS);
  }, VISIBLE_MS);
}
