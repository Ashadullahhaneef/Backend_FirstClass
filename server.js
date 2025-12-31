//create a server
const express = require("express");
const app = express();

//server listen on port number
app.listen(8000, () => {
  console.log("Server Started at port no. 8000");
});


//used to parse request.body in express => PUT or POST case
const bodyParser = require("body-parser");
//specifically parse JSON data & add it to the request.Body object.
app.use(bodyParser.json());

//Make a routes on https request
app.get("/", (request, response) => {
  response.send("hello jee, kaise ho saare.");
});

app.post("/api/cars", (request, response) => {
  const { name, brand } = request.body;
  console.log(name);
  console.log(brand);
  response.send("Car Submitted Successfully");
});
