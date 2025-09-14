const express = require("express")
const app = express()

//middleware
app.use(express.json())


let Books= [
    {
        id : 1,
        title :'Book1'

    },
      {
        id : 2,
        title :'Book2'

    }
]

//routes

app.get('/',(req,res)=>{
    res.json({
        message : "Welcome to our Book Store API"
    });
})

app.get('/get/:id',(req,res)=>{
    const book = Books.find(item=> item.id === parseInt(req.params.id));
    if(book){
        res.status(200).json(book)
    }else{
        res.status(404).json({
            message : "Sorry Book Not found Please try another one!"
        })
    }
})

app.post('/add', (req,res)=>{
    const newBook = {
        id : Books.length +1,
        title : `Book ${Books.length +1}`
    }
    Books.push(newBook);
    res.status(200).json({
        data : newBook,
        message : "New Book Added Successfully"
    });
})

app.put('/update/:id',(req,res)=>{
    const findCurrentBook = Books.find(BookItem => BookItem.id === parseInt(req.params.id))
    if(findCurrentBook){
        findCurrentBook.title = req.body.title || findCurrentBook.title

        res.status(200).json({
            message : `Book with id ${req.params.id} updated successfully`,
            data : findCurrentBook
        })
    }else{
        res.status(404).json({
            message : "Book Not Found"
        })
    }
})

app.delete('/delete/:id',(req,res)=>{
    const findCurrentIndex = Books.findIndex(items=>items.id===parseInt(req.params.id));
    if(findCurrentIndex !== -1){
        const deletedBook = Books.splice(findCurrentIndex,1)
        res.status(200).json({
            message:'Book deleted successfuly',
            data:deletedBook[0]
        })
    }else{
        res.status(404).json({
            message: 'requested book not found',
        })
    }
})

app.get('/get',(req,res)=>{
    res.json(Books)
})


const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`Server running on Port ${PORT}`)
})