import express from "express";
import cors from "cors";

const app = express();

// middleware
app.get(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      // add production url (ip or domain name)
    ],
    credentials: true,
    // methods: ["GET", "POST", "PUT"],
    // allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Api route
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello form server" });
});

// Docker port binding
const PORT = 4000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running at port: http://localhost:${PORT}`);
});
