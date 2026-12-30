/** Opens the browser print dialog configured for a clean 1-page PDF resume. */
export function printResume(name: string) {
  const previous = document.title;
  document.title = `${name.replace(/\s+/g, '_')}_Resume`;
  window.print();
  window.setTimeout(() => {
    document.title = previous;
  }, 500);
}
