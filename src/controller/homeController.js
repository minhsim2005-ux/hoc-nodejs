import mysql from "mysql2";
//create connect to database
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "jwt",
});

const handleHelloWorld = (req, res) => {
  return res.render("home.ejs");
};

const handleUserPage = (req, res) => {
  return res.render("user.ejs");
};

const handleCreateNewUser = (req, res) => {
  let email = req.body.email;
  let password = req.body.password;
  let username = req.body.username;

  connection.query(
    "INSERT INTO users (email, password, username) VALUES (?, ?, ?)",
    [email, password, username],
    function (err, results, fields) {
      console.log(results);
      console.log(fields);
    }
  );
  return res.send("Homecontroller");
};
module.exports = {
  handleHelloWorld,
  handleUserPage,
  handleCreateNewUser,
};
