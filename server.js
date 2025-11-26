import express from "express";
import cors from "cors";

const app = express();
const port = 8000//process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


const pricingData = [];
const contactData = [];




app.get("/pricing", (req, res) => {
    res.json({
        success: true,
        count: pricingData.length,
        data: pricingData
    });
});


app.post("/pricing", (req, res) => {
    const { name, email, company } = req.body;

    if (!name || !email || !company) {
        return res.status(400).json({ success: false, message: "All fields required" });
    }

    const entry = { id: pricingData.length + 1, name, email, company };
    pricingData.push(entry);

    res.json({ success: true, message: "Pricing request saved", data: entry });
});




app.get("/contact", (req, res) => {
    res.json({
        success: true,
        count: contactData.length,
        data: contactData
    });
});


app.post("/contact", (req, res) => {
    const { name, email, companyname, subject, message } = req.body;

    if (!name || !email || !companyname || !subject || !message) {
        return res.status(400).json({ success: false, message: "All fields required" });
    }

    const entry = {
        id: contactData.length + 1,
        name,
        email,
        companyname,
        subject,
        message
    };

    contactData.push(entry);

    res.json({ success: true, message: "Contact message saved", data: entry });
});


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

