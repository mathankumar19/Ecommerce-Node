import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import registerSignupRoute from "./apis/signup.js";
import registerLoginRoute from "./apis/login.js";
import Product from "./models/Product.js";


const app = express();
const PORT = 8000;

console.log("Before MongoDB connection...");

mongoose
  .connect("mongodb://127.0.0.1:27017/reactdb")
  .then(() => console.log("✅ MongoDB Connected successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Failed", err));

console.log("After MongoDB connection...");

const users = [
    { id: 1, name: "mathan", course: "HTML", price: 10000 },
    { id: 2, name: "kumar", course: "CSS", price: 200 },
    { id: 3, name: "express", course: "Node", price: 500 },
    { id: 4, name: "node", course: "react", price: 1000 }
];

app.use(cors()); // using cors for access api in another origin

// app.use(cors({
//     origin: "http://localhost:3000"
// }));

app.get("/api/healthcheck", (req, res) => {
    res.send({ msg: "api working fine" })
});


app.get("/", (req, res) => {
    res.send({ msg: "api working fine" }) // send object
});

app.get("/api/users", (req, res) => {
    res.send(users) // send object as array
});

app.get("/api/users/:id", (req, res) => {
    const currentReqID = req.params.id
    const currentUser = users.find((user) => user.id == currentReqID)
    if (currentUser) {
        res.status(200).send(currentUser)
    }
    res.status(404).send({ msg: "User Not found" })
});

app.use(express.json())
app.post("/api/users", (req, res) => {
    const { body } = req;
    const newUser = { id: users[users.length - 1].id + 1, ...body }
    users.push(newUser)
    return res.status(201).send(users)
});


app.put("/api/users/:id", (req, res) => {
    const currentReqID = req.params.id
    const currentUserIndex = users.findIndex((user) => user.id == currentReqID)
    if (currentUserIndex === -1) {
        res.status(404).send({ msg: "User Not found" })
    }
    const { body } = req;
    users[currentUserIndex] = { id: currentReqID, ...body }
    res.send({ msg: "updated" })
});

app.patch("/api/users/:id", (req, res) => {
    const currentReqID = req.params.id
    const currentUserIndex = users.findIndex((user) => user.id == currentReqID)
    if (currentUserIndex === -1) {
        res.status(404).send({ msg: "User Not found" })
    }
    const { body } = req;
    users[currentUserIndex] = { ...users[currentUserIndex], ...body }
    res.send({ msg: "updated" })
});

app.delete("/api/users/:id", (req, res) => {
    const currentReqID = req.params.id
    const currentUserIndex = users.findIndex((user) => user.id == currentReqID)
    if (currentUserIndex === -1) {
        res.status(404).send({ msg: "User Not found" })
    }
    const { body } = req;
    users.splice(currentUserIndex, 1);
    res.send({ msg: "updated" })
});


app.get("/api/mathan", (req, res) => {
    res.send({ msg: "mathan is here" })
})

// Add products from Postman (no external API)
app.post("/products", async (req, res) => {
  try {
    const payload = req.body;

    // Wrapped bulk insert: { products: [...] }
    if (Array.isArray(payload.products)) {
      const created = await Product.insertMany(payload.products);
      return res.status(201).json({
        message: "Products created",
        count: created.length,
      });
    }

    // Bulk insert: send an array of products
    if (Array.isArray(payload)) {
      const created = await Product.insertMany(payload);
      return res.status(201).json({
        message: "Products created",
        count: created.length,
      });
    }

    // Single insert: send one product object
    const created = await Product.create(payload);
    return res.status(201).json({
      message: "Product created",
      product: created,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Failed to create product(s)",
      error: err.message,
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ id: 1 });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch products",
      error: err.message,
    });
  }
});

app.get("/product/:id", async (req, res) => {
  try {
    const product = await Product.findOne({ id: Number(req.params.id) });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch product",
      error: err.message,
    });
  }
});

registerSignupRoute(app);
registerLoginRoute(app);

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}/`)
});

export default app;