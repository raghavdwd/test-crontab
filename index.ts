import express from "express";

//secure endpoint
const app = express();
const port = 3001;

app.use(express.json());

const login = (req: express.Request, res: express.Response) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "password") {
    res.status(200).json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};
const appHealth = (req: express.Request, res: express.Response) => {
  res.status(200).json({ message: "App is healthy" });
};

app.get("/health", appHealth);

app.post("/login", login);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
