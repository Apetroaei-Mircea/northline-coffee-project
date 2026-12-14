const brewNotes = document.querySelectorAll(".coffee-card details");

for (const note of brewNotes) {
  note.addEventListener("toggle", () => {
    if (!note.open) return;

    for (const otherNote of brewNotes) {
      if (otherNote !== note) otherNote.open = false;
    }
  });
}
