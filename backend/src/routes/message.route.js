import express from "express";
const router1 = express.Router();
//it will helps us to avoid the mess up...
router1.get("/send", (req, res) => {
    res.send("Send message endpoint");
});

router1.get("/receive", (req, res) => {
    res.send("received message endpoint");
})

export default router1;