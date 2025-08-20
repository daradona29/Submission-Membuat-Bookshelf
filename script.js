let books = [];

function renderBooks() {
  const readingColumn = document.getElementById("readingColumn");
  const finishedColumn = document.getElementById("finishedColumn");
  readingColumn.innerHTML = `<h2>Books in Progress</h2><div class="book-list"></div>`;
  finishedColumn.innerHTML = `<h2>Finished Books</h2><div class="book-list"></div>`;

  const readingList = readingColumn.querySelector(".book-list");
  const finishedList = finishedColumn.querySelector(".book-list");

  books.forEach((book) => {
    const bookElement = createBookElement(book);
    if (book.isComplete) {
      finishedList.appendChild(bookElement);
    } else {
      readingList.appendChild(bookElement);
    }
  });
}

function createBookElement(book) {
  const bookElement = document.createElement("div");
  bookElement.classList.add("book");
  bookElement.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Year:</strong> ${book.year}</p>
      <button class="moveButton" onclick="moveBook('${book.id}', '${
    book.isComplete ? "reading" : "finished"
  }')">Move to ${book.isComplete ? "Reading" : "Finished"}</button>
      <button class="deleteButton" onclick="deleteBook('${
        book.id
      }')">Delete</button>
    `;
  return bookElement;
}

function addBook(title, author, year) {
  const id = +new Date();
  const isComplete = false;
  const parsedYear = parseInt(year);
  if (isNaN(parsedYear)) {
    alert("Please enter a valid year!");
    return;
  }
  const newBook = { id, title, author, year: parsedYear, isComplete };
  books.push(newBook);
  renderBooks();
  saveBooks();
}

function moveBook(id, destination) {
  const index = books.findIndex((book) => book.id == id);
  if (index !== -1) {
    books[index].isComplete = destination === "finished";
    renderBooks();
    saveBooks();
  }
}

function deleteBook(id) {
  const customDialog = document.getElementById("customDialog");
  const confirmDeleteButton = document.getElementById("confirmDeleteButton");
  const cancelDeleteButton = document.getElementById("cancelDeleteButton");

  customDialog.style.display = "block";

  confirmDeleteButton.removeEventListener("click", confirmDeleteHandler);
  cancelDeleteButton.removeEventListener("click", cancelDeleteHandler);

  confirmDeleteButton.addEventListener("click", confirmDeleteHandler);
  cancelDeleteButton.addEventListener("click", cancelDeleteHandler);

  function confirmDeleteHandler() {
    customDialog.style.display = "none";
    books = books.filter((book) => book.id != id);
    renderBooks();
    saveBooks();

    confirmDeleteButton.removeEventListener("click", confirmDeleteHandler);
    cancelDeleteButton.removeEventListener("click", cancelDeleteHandler);
  }

  function cancelDeleteHandler() {
    customDialog.style.display = "none";

    confirmDeleteButton.removeEventListener("click", confirmDeleteHandler);
    cancelDeleteButton.removeEventListener("click", cancelDeleteHandler);
  }
}

function saveBooks() {
  localStorage.setItem("books", JSON.stringify(books));
}

document.addEventListener("DOMContentLoaded", function () {
  const storedBooks = localStorage.getItem("books");
  if (storedBooks) {
    books = JSON.parse(storedBooks);
    renderBooks();
  }
});

document
  .getElementById("addBookForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const year = document.getElementById("year").value;
    if (title && author && year) {
      addBook(title, author, year);
      document.getElementById("addBookForm").reset();
    } else {
      alert("Please fill in all fields!");
    }
  });

document
  .getElementById("searchForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const searchTerm = document
      .getElementById("searchInput")
      .value.toLowerCase();
    const filteredBooks = books.filter((book) => {
      return (
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.year.toLowerCase().includes(searchTerm)
      );
    });
    renderFilteredBooks(filteredBooks);
  });

function renderFilteredBooks(filteredBooks) {
  const readingColumn = document.getElementById("readingColumn");
  const finishedColumn = document.getElementById("finishedColumn");
  readingColumn.innerHTML = `<h2>Books in Progress</h2><div class="book-list"></div>`;
  finishedColumn.innerHTML = `<h2>Finished Books</h2><div class="book-list"></div>`;

  const readingList = readingColumn.querySelector(".book-list");
  const finishedList = finishedColumn.querySelector(".book-list");

  filteredBooks.forEach((book) => {
    const bookElement = createBookElement(book);
    if (book.isComplete) {
      bookElement.classList.add("filtered-finished-book");
      finishedList.appendChild(bookElement);
    } else {
      bookElement.classList.add("filtered-reading-book");
      readingList.appendChild(bookElement);
    }
  });

  document.getElementById("searchInput").value = "";
}
