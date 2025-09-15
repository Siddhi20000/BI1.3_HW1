// ------------------------------------------BACKEND CREATED FOR BI1.2_HW1 SPECIFICALLY-----------------------------------------
const express= require("express");
const app= express();

const {initializeDatabase}= require("./db/db.connect");
const Book= require("./models/book.models");

app.use(express.json());
const cors= require("cors");

const corsOptions={
    origin: "*",
    credentials: true,
}

app.use(cors(corsOptions)); // Allow all origins (simple fix) 

initializeDatabase();

async function createBooks(newBook) {
    try{
        const bookData= new Book(newBook);
        const saveBookData= await bookData.save();
        return saveBookData;
    }
    catch(error){
        throw error;
    }
}

app.post("/books", async(req,res)=>{
    try{
        const finalBookData= await createBooks(req.body);
        res.status(201).json({message: "book added successfully", book: finalBookData});
    }
    catch(error){
        //console.error(error);
        //res.status(500).json({error: "Failed to add book"});
        console.error("Error while saving book:", error.message);
        res.status(500).json({ error: error.message });
    }
});

async function readAllBooks(){
    try{
        const allBooks= await Book.find();
        return allBooks
    }
    catch(error){
        throw error;
    }
}

app.get("/books", async(req,res)=>{
    try{
        const books= await readAllBooks();
        if(books.length!=0){
            res.json(books);
        }
        else{
            res.status(500).json({error: "no books found"});
        }
    }
    catch(error){
        res.status(500).json({error: "failed to fetch book data"});
    }
});

//--------------------added for BI1.3_HW1----------------------------

async function deleteBook(bookId){
    try{
        const deletedBook= await Book.findByIdAndDelete(bookId);
        return deletedBook;
    }
    catch(error){
        console.log(error);
    }
}

app.delete("/books/:bookId", async(req,res)=>{
    try{
        const deletedBook= await deleteBook(req.params.bookId);
        if(deletedBook){
            res.status(200).json({message: "Book deleted successfully."});
        }
    }
    catch(error){
        res.status(500).json({error: "Failed to delete Book"});
    }
})


const PORT=3000
app.listen(PORT, ()=>{
    console.log(`Server is runing on ${PORT}`);
});



