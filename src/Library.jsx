import Book from './Book.jsx';

export default function Library({books}){
    console.log(books);
    return(
        <div>
            <h2>My national central Library</h2>
            <p>Books collection :{books.length}</p>
            <p>address</p>
            <ul>
                {
                    books.map(book=> <Book key={book.id} book={book}></Book>)
                }
            </ul>
        </div>
    
    )
 }