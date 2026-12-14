// Keep keyboard navigation at the destination after following a section link.
document.querySelectorAll('a[href="#coffees"], a[href="#roaster"]').forEach((link) => {
  link.addEventListener("click", () => {
    const heading = document.getElementById(link.hash.slice(1));
    heading.focus({ preventScroll: true });
  });
});
