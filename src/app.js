const express = require("express");

const app = express();

app.use("/test", function (req, res) {
  res.send("Hello from the test server");
});
app.use(function (req, res) {
  res.send("Hello from the server");
});
app.use(function (req, res) {
  res.send("Hello from the server");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
