import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = Number(process.env.PORT || 3000);
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const MAX_ACTIVE_GUESTS = Number(process.env.MAX_ACTIVE_GUESTS || 200);
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",").map(value => value.trim()).filter(Boolean);

// MVP only: sessions live in memory and disappear when this process restarts.
const sessions = new Map();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "10kb" }));

const guestLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Demasiadas tentativas. Tenta novamente mais tarde." }
});

function removeExpiredSessions() {
  const now = Date.now();
  for (const [token, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(token);
  }
}

function chooseTeam() {
  let red = 0;
  let blue = 0;
  for (const session of sessions.values()) {
    if (session.team === "Red") red++;
    else if (session.team === "Blue") blue++;
  }
  if (red < blue) return "Red";
  if (blue < red) return "Blue";
  return crypto.randomInt(0, 2) === 0 ? "Red" : "Blue";
}

app.get("/health", (_req, res) => {
  removeExpiredSessions();
  res.json({
    status: "ok",
    service: "tibia-classic-guest-api",
    activeGuestSessions: sessions.size,
    maxActiveGuests: MAX_ACTIVE_GUESTS,
    gameServerConnected: false
  });
});

app.post("/api/guest", guestLimiter, (_req, res) => {
  removeExpiredSessions();
  if (sessions.size >= MAX_ACTIVE_GUESTS) {
    return res.status(503).json({ error: "O mundo está cheio. Tenta novamente dentro de alguns minutos." });
  }

  const token = crypto.randomBytes(32).toString("base64url");
  const team = chooseTeam();
  const suffix = crypto.randomInt(1000, 10000);
  const now = Date.now();
  const session = {
    token,
    createdAt: new Date(now).toISOString(),
    expiresAt: now + SESSION_TTL_MS,
    team,
    character: {
      name: `Guest${suffix}`,
      level: 200,
      vocation: "Knight",
      team,
      outfit: team === "Red" ? "red" : "blue"
    }
  };
  sessions.set(token, session);

  return res.status(201).json({
    sessionToken: token,
    expiresAt: new Date(session.expiresAt).toISOString(),
    character: session.character,
    game: {
      connected: false,
      message: "Sessão de convidado criada. O cliente de jogo e o servidor MMORPG ainda não estão ligados."
    }
  });
});

app.get("/api/guest/me", (req, res) => {
  removeExpiredSessions();
  const authorization = req.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  const session = sessions.get(token);
  if (!session) return res.status(401).json({ error: "Sessão inválida ou expirada." });

  return res.json({
    expiresAt: new Date(session.expiresAt).toISOString(),
    character: session.character,
    game: { connected: false }
  });
});

app.use((err, _req, res, _next) => {
  if (err.message === "Origin not allowed by CORS") {
    return res.status(403).json({ error: "Origem não autorizada." });
  }
  console.error(err);
  return res.status(500).json({ error: "Erro interno do servidor." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Tibia Classic Guest API listening on port ${PORT}`);
});