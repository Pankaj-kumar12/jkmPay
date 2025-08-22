const express = require("express");
const path = require("path");
const QRCode = require("qrcode");

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));

// Payment URLs
const urls = {
  googlepay: "https://pay.google.com",
  phonepe: "https://www.phonepe.com",
  paytm: "https://paytm.com",
  
  mypay: "upi://pay?pa=netc.34161FA820328AA2D2052EC0@mairtel&pn=Ronnie&am=10&cu=INR"
};


app.get("/", (req, res) => {
  res.render("index");
});


app.get("/payment-options", (req, res) => {
  const { type } = req.query; 
  res.render("options", { type });
});


app.get("/pay", async (req, res) => {
  const { method } = req.query;
  const url = urls[method];

  if (!url) return res.status(400).send("Unknown payment method");

  if (method === "mypay") {
    
    try {
      const qrDataUrl = await QRCode.toDataURL(url);
      return res.render("qr", { qrDataUrl, upiUrl: url });
    } catch (err) {
      return res.status(500).send("Error generating QR");
    }
  }

  res.redirect(url);
});

// Start Server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
