//const express = require('express');

import express from "express";
import dotenv from "dotenv";
import router from "./routes/auth.route.js";
import router1 from "./routes/message.route.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use("/api/auth/", router);
//when we hit into this path the middleware will begin so inside the router not required to enter the full path
app.use("/api/messages/", router1);



app.listen(PORT, "127.0.0.1", () => console.log(`server was running perfectly on ${PORT}`));
