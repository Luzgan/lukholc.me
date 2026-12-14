require("dotenv").config();

const express = require("express");
const path = require("path");
const compression = require("compression");
const helmet = require("helmet");
const https = require("https");
const http = require("http");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const HTTPS_PORT = process.env.HTTPS_PORT || 443;

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        scriptSrc: ["'self'", "https://www.googletagmanager.com", "https://www.google-analytics.com"],
        connectSrc: ["'self'", "https://www.google-analytics.com", "https://analytics.google.com", "https://*.google-analytics.com", "https://*.analytics.google.com"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  })
);

// Compression middleware
app.use(compression());

// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use(
  "/vendor/aos/aos.js",
  express.static(path.join(__dirname, "node_modules/aos/dist/aos.js"))
);

// Routes
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// The contact form (POST /api/contact) is answered by the shared contact-relay service,
// which nginx forwards it to.

// 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Server startup
try {
  // Try to load SSL certificates for HTTPS
  const httpsOptions = {
    cert: fs.readFileSync("/etc/letsencrypt/live/lukholc.me/fullchain.pem"),
    key: fs.readFileSync("/etc/letsencrypt/live/lukholc.me/privkey.pem"),
  };

  // Create HTTPS server
  https.createServer(httpsOptions, app).listen(HTTPS_PORT, () => {
    console.log(`🔒 HTTPS Server running on https://localhost:${HTTPS_PORT}`);
  });

  // Create HTTP server that redirects to HTTPS
  const redirectApp = express();
  redirectApp.use((req, res) => {
    res.redirect(`https://${req.headers.host}${req.url}`);
  });

  http.createServer(redirectApp).listen(PORT, () => {
    console.log(
      `🔄 HTTP Server redirecting to HTTPS on http://localhost:${PORT}`
    );
  });
} catch (error) {
  // Fallback to HTTP only if certificates not found
  console.log("⚠️  SSL certificates not found, running HTTP only");
  console.log(
    "📝 To enable HTTPS, run: sudo certbot certonly --standalone -d lukholc.me -d www.lukholc.me"
  );

  app.listen(PORT, () => {
    console.log(`🚀 HTTP Server running on http://localhost:${PORT}`);
  });
}
