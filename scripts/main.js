const titleInput = document.getElementById("title-input");
const noteInput = document.getElementById("note-input");
const createBtn = document.getElementById("create-btn");
const cardsWrap = document.getElementById("cards-wrap");

createBtn.addEventListener("click", function () {
  const newTitle = titleInput.value;
  const newNoteText = noteInput.value;
  const newNote = document.createElement("div");
  const newTime = new Date().toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const newDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  if (newTitle !== "" && newNoteText !== "") {
    newNote.classList.add("card");
    newNote.innerHTML = `
    <div class="actions">
    <button class="delete" title="delete note"><img src="src/images/delete.png" alt=""></button>
    </div>
    <h3>${newTitle}</h3>
    <p>${newNoteText}</p>
    <small>${newTime} ${newDate}</small>
    `;
    cardsWrap.appendChild(newNote);
    titleInput.value = "";
    noteInput.value = "";
    console.log("Create done!");
  } else {
    console.error("Empty inputs! Add a title and some note");
    alert("Your note is incomplete");
  }
});

cardsWrap.addEventListener("click", function (event) {
  if (event.target.closest(".delete")) {
    event.target.closest(".card").remove();
  }
});
