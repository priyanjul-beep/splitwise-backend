const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/users", require("./routes/user.routes"));
app.use("/api/groups", require("./routes/group.routes"));
app.use("/api/expenses", require("./routes/expense.routes"));


module.exports = app;
