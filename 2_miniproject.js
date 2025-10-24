function Book(title, author, year) {
  this.title = title;
  this.author = author;
  this.year = year;
}

// Array to store book objects
const books = [
  new Book("The Alchemist", "Paulo Coelho", 1988),
  new Book("Atomic Habits", "James Clear", 2018),
  new Book("Rich Dad Poor Dad", "Robert Kiyosaki", 1997),
  new Book("Deep Work", "Cal Newport", 2016)
];

// Function to display all books
function displayBooks() {
  console.log("List of Books:");
  console.table(books);
}

// Function to search for a book by title
function searchBookByTitle(searchTitle) {
  const foundBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTitle.toLowerCase())
  );

  if (foundBooks.length > 0) {
    console.log(`Books matching "${searchTitle}":`);
    console.table(foundBooks);
  } else {
    console.log(`No books found with title containing "${searchTitle}".`);
  }
}

// Display all books initially
displayBooks();

// Example search
searchBookByTitle("Deep Work");