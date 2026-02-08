const app = require("./src/app");

const PORT = process.env.PORT || 2306;

console.log(PORT);

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

process.on("SIGNINT", () => {
  server.close(() => {
    console.log("Exit server express");
  });
});
