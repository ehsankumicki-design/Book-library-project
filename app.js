// Load saved data
let books = JSON.parse(
    localStorage.getItem("books")
) || [];

let history = JSON.parse(
    localStorage.getItem("history")
) || [];

let editingId = null;


// Save data
function saveData() {

    localStorage.setItem(
        "books",
        JSON.stringify(books)
    );

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

}


// Add or Update Book
document.getElementById("bookForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let category = document.getElementById("category").value;

    if (!title || !author || !category) return;

    if (editingId !== null) {

        let book = books.find(b => b.id === editingId);

        if (book) {
            book.title = title;
            book.author = author;
            book.category = category;
        }

        editingId = null;

        document.getElementById("formHeading")
        .textContent = "Add New Book";

        document.getElementById("submitButton")
        .textContent = "Add Book";

        document.getElementById("cancelButton")
        .hidden = true;

    } else {

        books.push({
            id: Date.now(),
            title: title,
            author: author,
            category: category,
            status: "Available"
        });

    }

    this.reset();

    saveData();
    renderBooks();

});


// Display Books
function renderBooks() {

    let list = document.getElementById("bookList");

    list.innerHTML = "";

    let search = document.getElementById("search")
    .value.toLowerCase();

    let category = document.getElementById("filterCategory")
    .value;

    let filteredBooks = books.filter(book => {

        let matchesSearch =
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search);

        let matchesCategory =
            category === "" || book.category === category;

        return matchesSearch && matchesCategory;

    });

    document.getElementById("emptyMessage").hidden =
        filteredBooks.length > 0;

    filteredBooks.forEach(book => {

        let row = document.createElement("tr");

        let title = document.createElement("td");
        title.textContent = book.title;

        let author = document.createElement("td");
        author.textContent = book.author;

        let categoryCell = document.createElement("td");
        categoryCell.textContent = book.category;

        let status = document.createElement("td");
        status.textContent = book.status;
        status.className =
            book.status === "Available" ? "available" : "borrowed";

        let actions = document.createElement("td");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editBook(book.id);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deleteBook(book.id);

        let borrowBtn = document.createElement("button");

        borrowBtn.textContent =
            book.status === "Available" ? "Borrow" : "Return";

        borrowBtn.className =
            book.status === "Available" ? "borrow" : "return";

        borrowBtn.onclick = () => toggleBorrow(book.id);

        actions.append(editBtn, deleteBtn, borrowBtn);

        row.append(title, author, categoryCell, status, actions);

        list.appendChild(row);

    });

    // Update statistics
    document.getElementById("totalBooks").textContent =
        books.length;

    document.getElementById("availableBooks").textContent =
        books.filter(b => b.status === "Available").length;

    document.getElementById("borrowedBooks").textContent =
        books.filter(b => b.status === "Borrowed").length;

    renderHistory();
