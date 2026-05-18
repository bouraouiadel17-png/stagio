const express =
require("express");

const mongoose =
require("mongoose");

const cors =
require("cors");

require("dotenv").config();

// ================= CREATE ADMINS =================
const createAdmins =
require("./utils/createAdmins");

// ================= ROUTES =================
const authRoutes =
require("./routes/authRoutes");

const studentRoutes =
require("./routes/studentRoutes");

const cvRoutes =
require("./routes/cvRoutes");

const companyRoutes =
require("./routes/companyRoutes");

const offerRoutes =
require("./routes/offerRoutes");

const applicationRoutes =
require("./routes/applicationRoutes");

const adminRoutes =
require("./routes/adminRoutes");

const stageRoutes =
require("./routes/stageRoutes");

const notificationRoutes =
require("./routes/notificationRoutes");

const messageRoutes =
require("./routes/messageRoutes");

const agreementRoutes =
require("./routes/agreementRoutes");

const aiRoutes =
require("./routes/aiRoutes");

// ================= APP =================
const app =
express();

// ================= MIDDLEWARE =================
app.use(cors());

app.use(
  express.json()
);

// ================= STATIC FILES =================
app.use(
  "/uploads",
  express.static(
    "uploads"
  )
);

// ================= TEST =================
app.get(
  "/",
  (req, res) => {
    res.send(
      "Stag.io API running"
    );
  }
);

// ================= API ROUTES =================
app.use(
  "/api/auth",
  authRoutes
);

// 🔥 IMPORTANT ORDER
// 🔥 الأفضل: كل واحد عندو path خاص

app.use("/api/students", studentRoutes);

app.use(
  "/api/company",
  companyRoutes
);

app.use(
  "/api/offers",
  offerRoutes
);

app.use(
  "/api/applications",
  applicationRoutes
);

app.use(
  "/api/admin",
  adminRoutes
);

app.use(
  "/api/stages",
  stageRoutes
);

app.use(
  "/api/notifications",
  notificationRoutes
);

app.use(
  "/api/messages",
  messageRoutes
);

app.use(
  "/api/agreements",
  agreementRoutes
);

app.use(
  "/api/ai",
  aiRoutes
);

// ================= DATABASE =================
mongoose
  .connect(
    process.env.MONGO_URI
  )
  .then(
    async () => {
      console.log(
        "MongoDB Connected"
      );

      await createAdmins();
    }
  )
  .catch(
    (err) =>
      console.log(
        err
      )
  );

// ================= SERVER =================
const PORT =
  process.env.PORT ||
  5000;

app.listen(
  PORT,
  () => {
    console.log(
      `Server running on port ${PORT}`
    );
  }
);