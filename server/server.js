import express  from "express"
import "dotenv/config";
import cors from 'cors';


const app = express();


//allow to connect frontend to  backend 
app.use(cors())  



app.get('/' , (request,response) => {
    response.send("Nxt-Stay API is Working fine")
})





const PORT = process.env.PORT || 3000;


app.listen(PORT , () => {
    console.log(`Server is running on port ${PORT} `)
})