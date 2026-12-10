// Store the API's base URL in a constant 
// Use fetch() with .then() to get all books and log them to the console
async function getApiData() {
  const apiUrl = "https://matthew-dean-brown.github.io/lifechoices_api/";

  const response = await fetch(apiUrl);
  const dataObject = await response.json();

  console.log(dataObject);
}

getApiData()

//Rewrite the same request as an async function using asyn/await 

async function fetchData() {
  try {
    const response = await fetch('https://matthew-dean-brown.github.io/lifechoices_api/');
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}

// Fetch a single book by its id and log its title and year using a template literal 

async function getBookById(id) {
  try {
    const response = await fetch("https://matthew-dean-brown.github.io/lifechoices_api/");

  
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    const book = data.books.find(item => item.id === id);

    if (!book) {
      console.log(`No book found with ID: ${id}`);
      return;
    }

    console.log(`Title: ${book.title}, Year: ${book.year}`);
  } catch (error) {
    console.error("Failed to fetch book:", error);
  }
}


getBookById(7);

// Check response .ok and throw an error if the request fails (test it with /books/999)

async function getBook(id) {
  try {
    const response = await fetch(`https://matthew-dean-brown.github.io/lifechoices_api/{id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status} (${response.statusText})`);
    }

    const data = await response.json();
    console.log("Book data:", data);
    return data;

  } catch (error) {
     console.error("Request failed:", error.message);
  // Wrap your requests in try...catch and log a friendly error message
    console.error("Oops! Could not load the book details:", error.message);
  }
}

getBook(999);

// Fetch the authors and the members at the same time using promise.all()
let url = ("https://matthew-dean-brown.github.io/lifechoices_api/")
async function GetAuthorsandMembers() {
  try {
    const [AuthorsRes, membersrRes] = await Promise.all([fetch (url), fetch (url)])
    if(!AuthorsRes.ok, !membersrRes.ok) {
     throw new Error ("Fail to load details")
    } 
    const [AuthorsData, MembersData] = await Promise.all([AuthorsRes.json(), membersrRes.json])
    console.log(AuthorsData.authors)
    console.log(MembersData.members)
    } catch (error){
      console.log("Failed to load details", error.message)
    }
} 

GetAuthorsandMembers()