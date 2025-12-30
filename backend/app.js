const express = require("express");
const cors = require("cors");

const companyRoutes = require("./routes/companyRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/companies", companyRoutes);
app.use("/api/applications", applicationRoutes);

app.listen(5000, () => {
    console.log("✅ Backend running on port 5000");
});
