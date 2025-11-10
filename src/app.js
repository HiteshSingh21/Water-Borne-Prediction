const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const authRoutes = require("./routes/auth")
const dashboardRoutes = require("./routes/dashboard")
const reportsRoutes = require("./routes/reports")
const demoRoutes = require("./routes/demo")
const diseaseRoutes = require("./routes/disease")
const outbreakRoutes = require("./routes/outbreak")
const locationRoutes = require("./routes/locations")
const uploadRoutes = require("./routes/upload")
const errorHandler = require("./middleware/errorHandler")

const app = express()

// Middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/reports", reportsRoutes)
app.use("/api/demo", demoRoutes)
app.use("/api/disease", diseaseRoutes)
app.use("/api/outbreak", outbreakRoutes)
app.use("/api/locations", locationRoutes)
app.use("/api/upload", uploadRoutes)

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" })
})

app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})
