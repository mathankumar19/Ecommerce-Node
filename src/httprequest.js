
import express from "express";
const app = express()

const PORT = 8000

const users = [
    { id: 1, name: "mathan" },
    { id: 2, name: "kumar" },
    { id: 3, name: "Archana" },
    { id: 4, name: "undefined" },
    { id: 5, name: "arun" },
    { id: 6, name: "karthi" },
    { id: 7, name: "vignesh" },
    { id: 8, name: "manikandan" },
    { id: 9, name: "saravanan" },
    { id: 10, name: "bala" },
    { id: 11, name: "mathan" }
]


const products = [
    { id: "1", product_name: "Iphone", price: 100 },
    { id: "2", product_name: "Macbook", price: 200 },
    { id: "3", product_name: "Ipad", price: 150 },
    { id: "4", product_name: "Samsung", price: 250 }
]

app.get("/", (req, res) => {
    res.send({ message: "Hello world" })
})
// Query Params for users /api/users?filter=name&value=mathan
app.get("/api/users", (req, res) => {

    const { filter, value } = req.query
    if (filter && value) {
        return res.send(users.filter((user) => user[filter].toLowerCase().includes(value.toLowerCase())))
    } else {
        return res.send(users)
    }
    // only value return 
    // const { val } = req.query
    // console.log(val)
    // return res.send(users.filter((user) => user.name.includes(val)))

})

// Routes Params /api/users/1
app.get("/api/users/:id", (req, res) => {
    const id = req.params.id;
    console.log(id)
    if (isNaN(parseInt(id))) {
        res.status(400).send({ message: "Invalid user ID" })
    }
    const user = users.find((user) => user.id == id);
    console.log(user)
    if (user) {
        res.send(user)
    }
    else {
        res.status(404).send({ message: "User not found" })
    }
})

// Query Params for products products?filter=product_name&value=Iphone
app.get("/api/products", (req, res) => {
    const { filter, value } = req.query
    if (filter && value) {
        return res.send(products.filter((product) => product[filter].toLowerCase().includes(value.toLowerCase())))
    } else {
        return res.send(products)
    }
})

// Route Params for products /api/products/1
app.get("/api/products/:id", (req, res) => {
    const id = req.params.id;
    if (isNaN(parseInt(id))) {
        res.status(400).send({ message: "Invalid product ID" })
    }
    const product = products.find((product) => product.id === id);

    if (product) {
        res.send(product)
    }
    else {
        res.status(404).send({ message: "Product not found" })
    }
})

app.use(express.json()) // POST call accepting it to JSON

// post method , adding to the user
app.post("/api/users", (req, res) => {
    console.log(req.body)
    const { body } = req
    const newUser = { id: users[users.length - 1].id + 1, ...body }
    users.push(newUser);
    res.status(201).send(newUser)
})


// Put Method, updating user data, replace the existing object
app.put("/api/users/:id", (req, res) => {
    const { body } = req;
    const id = req.params.id
    if (isNaN(id)) {
        res.status(400).send({ message: "Invalid user ID" })
    }
    const userIndex = users.findIndex((user) => user.id == id);
    if (userIndex === -1) {
        res.status(400).send({ msg: "user not found" });
    }
    users[userIndex] = { id: id, ...body }
    res.status(200).send({ msg: "Updated Successfully" })
})

// Patch Method, updating user data, only new value will update existing will be same as it is
app.patch("/api/users/:id", (req, res) => {
    const currentReqID = req.params.id
    const currentUserIndex = users.findIndex((user) => user.id == currentReqID)
    if (currentUserIndex === -1) {
        res.status(404).send({ msg: "User Not found" })
    }
    const { body } = req;
    users[currentUserIndex] = { ...users[currentUserIndex], ...body }
    res.send({ msg: "updated" })
})

// Delete Method , updating user data, deleting the current index
app.delete("/api/users/:id", (req, res) => {
    const currentReqID = req.params.id
    const currentUserIndex = users.findIndex((user) => user.id == currentReqID)
    if (currentUserIndex === -1) {
        res.status(404).send({ msg: "User Not found" })
    }
    const { body } = req;
    users.splice(currentUserIndex, 1);
    res.send({ msg: "updated" })
})


app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`)
})