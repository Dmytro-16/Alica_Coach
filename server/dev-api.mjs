/* eslint-env node */
import "dotenv/config";

// Même contournement TLS qu’Atlas en local (Avast / proxy) — permet l’appel HTTPS Resend
if (process.env.MONGODB_TLS_INSECURE === "true") {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}

import express from "express";
import { handleContactPost } from "./services/contact/handleContactPost.js";
import { createCheckoutSession } from "./services/stripe/createCheckoutSession.js";
import { handleTestimonialGet } from "./services/testimonials/handleTestimonialGet.js";
import { handleTestimonialPost } from "./services/testimonials/handleTestimonialPost.js";

const PORT = Number(process.env.CONTACT_API_PORT) || 3001;

const app = express();
app.use(express.json({ limit: "32kb" }));

// Contact
//------------------------------------------------------------------------------

app.post("/api/contact", async (req, res) => {
  const result = await handleContactPost(req.body);
  res.status(result.status).json(result.json);
});

app.post("/api/checkout", async (req, res) => {
  const result = await createCheckoutSession(req, req.body);
  res.status(result.status).json(result.json);
});

// Testimonials
//------------------------------------------------------------------------------

app.get("/api/testimonials", async (_req, res) => {
  const result = await handleTestimonialGet();
  res.status(result.status).json(result.json);
});

app.post("/api/testimonials/submit", async (req, res) => {
  const result = await handleTestimonialPost(req.body);
  res.status(result.status).json(result.json);
});

app.use((req, res) => {
  res.status(404).json({ ok: false, error: "not_found" });
});

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});