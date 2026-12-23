/** Keeps the last project year in the footer up to date. */
export function showCurrentYear(): void {
  const year = String(new Date().getFullYear());
  document.querySelectorAll<HTMLTimeElement>('[data-current-year]').forEach(element => {
    element.dateTime = year;
    element.textContent = year;
  });
}
