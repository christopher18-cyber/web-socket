import express from "express"
import http from "http"
import { Socket } from "socket.io"

const app = express()

const server = http.createServer(app)

const io = new Socket(server)

app.use(express.static("public"))

const users = new Set()

io.on("connection", (socket) => {
    console.log("A user is now connected.")

    // add a user, when they join
    socket.on("join", (userName) => {
        users.add(userName)

        // broadcast to all users, that a client has joined.
        io.emit("userJoined", userName)

        // send the updated list of users
        io.emit("userList", Array.from(users))

    })
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is now listening at port ${PORT}.`)
})