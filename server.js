import express from "express"
import http from "http"
import { Server } from "socket.io"

const app = express()

const server = http.createServer(app)

const io = new Server(server)

app.use(express.static("public"))

const users = new Set()

io.on("connection", (socket) => {
    console.log("A user is now connected.")

    // add a user, when they join
    socket.on("join", (userName) => {
        users.add(userName)

        socket.userName = userName

        // broadcast to all users, that a client has joined.
        io.emit("userJoined", userName)

        // send the updated list of users
        io.emit("userList", Array.from(users))

    })

    // handle incoming chat messages
    socket.on("chatMessage", (message) => {
        // broadcast the message to all the client.
        io.emit("chatMessage", message)
    })

    socket.on("disconnected", () => {
        console.log("An user is disconnected.");

        users.forEach(user => {
            if (user === socket.userName) {
                users.delete(user)

                io.emit("userLeft", user)

                io.emit("userList", Array.from(users))
            }
        })
    })
})

const PORT = 3000
server.listen(PORT, () => {
    console.log(`Server is now listening at port ${PORT}.`)
})