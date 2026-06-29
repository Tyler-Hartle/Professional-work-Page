const form = document.getElementById("bookForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("readerName").value.trim() || "Someone";
    const title = document.getElementById("bookTitle").value.trim();
    const reason = document.getElementById("bookReason").value.trim();
    const subject = encodeURIComponent(`Book recommendation: ${title}`);
    const body = encodeURIComponent(`Hi Tyler,\n\n${name} recommended this book for your professional growth list.\n\nBook: ${title}\n\nWhy they recommend it:\n${reason}\n\n`);
    window.location.href = `mailto:Thartl19@WGU.EDU?subject=${subject}&body=${body}`;
  });
}
