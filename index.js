var express = require("express");

const SERVER_PORT = 8089;
var app = express();

//Static middleware
app.use("/public", express.static("./public"));
app.use(express.json());
//app.use(express.text())
//https://expressjs.com/en/4x/api.html#express.urlencoded
app.use(express.urlencoded({ extended: true }));

app.listen(SERVER_PORT, () => {
  console.log(`Server running at http://localhost:${SERVER_PORT}/`);
});

// Exercise 4

//http://localhost:8089/hello
app.get("/hello", (req, res) => {
  res.status(200).send("<h1>Hello Express JS</h1>");
  //res.send("<h1>Welcome to Express Server</h1>")
  //res.end()
});

//http://localhost:8089/user
app.get("/user", (req, res) => {
  const usr = {
    firstname: "Nhu",
    lastname: "Ly",
  };

  //res.send(p)
  res.json(usr);
});

//http://localhost:8089/user/nhu/ly
//Path Parameter
app.post("/user/:fname/:lname", (req, res) => {
  //res.json(req.params)
  const { fname, lname } = req.params;
  res.send(`Hello ${fname} ${lname}`);
});

//Get data as a body parameter
//Use Postman or curl to invoke these endpoint
//http://localhost:8089/user
app.post("/user", (req, res) => {
  let data = req.body; //Get body data
  console.log(data);

  res.send(data);
});
