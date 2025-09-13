const express = require("express");
const { verifyToken } = require("./middleware/jwtMiddleware");
const authRoutes = require("./routes/authRoutes");
const app = express();
const port = 3000;

// middleware: transform the request body to a json object
app.use(express.json());

// data mock 
let items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
  { id: 3, name: "Item 3" },
];

// routes
app.get("/", (req, res) => {
  res.send("Items API");
});

// create crud items routes
app.get("/items", verifyToken ,(req, res) => {
  if (items.length === 0) {
    return res.status(404).json({ message: "No items found" });
  }
  res.status(200).json(items);
});

app.post("/items", (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ message: "Name is required" });
  }
  const id = items.length > 0 ? items[items.length - 1].id + 1 : 1;
  req.body.id = id;
  const newItem = {
    id,
    name: req.body.name,
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.put("/items/:id", (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ message: "Name is required" });
  }
  let item = items.find((item) => item.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }
  item.name = req.body.name;
  console.log(item);
  res.status(200).json(item);
});

app.delete("/items/:id", (req, res) => {
  if (!items[req.params.id]) {
    return res.status(404).json({ message: "Item not found" });
  }
  items.splice(req.params.id, 1);
  res.status(200).json(items);
});

// get item by id
app.get("/items/:id", (req, res) => {
  if (!items[req.params.id]) {
    return res.status(404).json({ message: "Item not found" });
  }
  const item = items[req.params.id];
  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.status(200).json(item);
});

// use routes 
app.use("/api/auth", authRoutes);

// start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
