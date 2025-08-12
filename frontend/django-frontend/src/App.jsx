import { use, useEffect, useState } from 'react'
import './App.css'

function App() {
  const [books,setBooks]=useState([])
 
const allBooks=async ()=>{
  const response=await fetch("http://127.0.0.1:8000/api/books/");
const data=await response.json();
setBooks(data);
}
 useEffect(()=>{
    allBooks();
  },[])
  return (
    <div className="form-container">
      <h2>📚 Book Entry Form</h2>
      <form>
        <label>
          <span>Book:</span>
          <input type="text" placeholder="Enter the book name" name="book" />
        </label>

        <label>
          <span>Author:</span>
          <input type="text" placeholder="Enter the author name" name="author" />
        </label>

        <label>
          <span>Price:</span>
          <input type="text" placeholder="Enter the price" name="price" />
        </label>

        <button type="submit">Submit</button>
      </form>
       {/* Display Books */}
      <h3>📖 Available Books</h3>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <strong>{book.book_name}</strong> — {book.book_author} (${book.price})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
