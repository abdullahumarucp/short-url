const express = require("express");
const path = require("path");
const { connectToMongoDB } = require("./connect");
const urlRouter = require("./routers/url");
const URL = require("./models/url");
const staticRouter = require("./routers/staticRouter");
const userRouter = require("./routers/user");

const app = express();
const port = 3000;

connectToMongoDB("mongodb://localhost:27017/short-url-test")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Failed to connect to MongoDB", err));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/url", urlRouter);
app.use("/user", userRouter);
app.use("/", staticRouter);
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortID: shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
  );

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  res.redirect(entry.redirectURL);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
