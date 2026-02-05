import exp from "express"
import { userApp } from "./APIs/userapi.js"
import { productApp } from "./APIs/productapi.js"
import { connect } from "mongoose"
import cookieParser from "cookie-parser"
const app = exp()
const port = 4000


async function connectDB() {
    try {
        await connect('mongodb://localhost:27017/anuragdb')
        console.log("Connected successfully")
        app.listen(port, () => console.log("server listening on port 4000..."))
    } catch (err) {
        console.log("errror in DB connection", err)
    }
}

connectDB();
app.use(exp.json())
app.use(cookieParser())
app.use('/user-api', userApp)
app.use('/product-api', productApp);


// error handler
app.use((err, req, res, next) => {
    res.status(201).json({ mesage: "error", reason: err.message })
})

