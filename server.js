const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyparser=require("body-parser");

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyparser.json());

// db connect
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "akashdb", 
});

db.connect((err) => {
  if (err) {
    console.log("DB not connected", err);
  } else {
    console.log("DB connected");
  }
});

// register
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

   const sql ="INSERT INTO info (name,email,password,role) VALUES (?,?,?,?)";

    db.query(sql, [name, email, password, "user"], (err) => {
      if (err)  return res.send(err);
          res.send("Registered successfully ");
    });
  });


  // const checkSql = "SELECT * FROM info WHERE email=?";

  // db.query(checkSql, [email], (err, result) => {
  //   if (result.length > 0) {
  //     return res.send("Email already exists ");
  //   }

   
// });

// login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM info WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {
    if (err) return res.send(err);

    if (result.length > 0) {
      res.send(result);
    } else {
      res.send([]);
    }
  });
});

// get user
app.get("/users", (req, res) => {
  db.query("SELECT * FROM info", (err, result) => {
    res.send(result);
  });
});

// get user one id
app.get("/users/:id", (req, res) => {
  db.query(
    "SELECT * FROM info WHERE id=?",
    [req.params.id],(err, result) => {
      res.send(result);
    }
  );
});

// update user
app.put("/update/:id", (req, res) => {
  const { name, email, password } = req.body;

  const sql ="UPDATE info SET name=?,email=?,password=? WHERE id=?";

  db.query(sql, [name, email, password, req.params.id], (err) => {
    if (err) return res.send(err);
    res.send("Updated ");
  });
});

// delete user
app.delete("/delete/:id", (req, res) => {
  db.query("DELETE FROM info WHERE id=?", [req.params.id], (err) => {
    if (err) return res.send(err);
    res.send("Deleted ");
  });
});

app.listen(port, () =>
  console.log(`Server running on port ${port}`)
);