import express from "express";

const app = express();
const portNumber = 8000;

app.use(express.json());

app.listen(portNumber, (req, res) => {
  console.log(`Server is woking at ${portNumber}`);
});

let users = [];

//Get request (retrieve data)
app.get("/", (req, res) => {
  res.send("Hey this is home page");
});

//Post request (post data)
app.post("/create", (req, res) => {
  console.log(req.body);
  users.push({ ...req.body, id: Date.now() });

  res.json({
    message: "User created successfully",
    data: users,
  });
});

//Put rquest (edit data)
app.put("/create/:id", (req, res) => {
  const { id } = req.params;
  //find user by id
  const findUser = users.findIndex((user) => user.id == id);
  console.log(findUser);

  //if user exits or not
  if (findUser === -1) {
    return res.json({
      message: "User not found ",
    });
  }

  //update user
  users[findUser] = { ...users[findUser], ...req.body };

  res.json({
    message: "User edited successfully",
    data: users[findUser],
  });
});

//Delete request (delete data)
app.delete("/create/:id", (req, res) => {
  const { id } = req.params;
  //find user by id
  const findUser = users.findIndex((user) => user.id == id);
  console.log(findUser);

  //if user exits or not
  if (findUser === -1) {
    return res.json({
      message: "User not found ",
    });
  }

  //filter user
  users = users.filter((user)=> user.id != id)

  res.json({
    message: "User deleted successfully",
    data: users
  });
});