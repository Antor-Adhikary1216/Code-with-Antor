import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

const port = Number(process.env.PORT) || 5000;

await connectDatabase();

const server = app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});

function shutDown(signal) {
  console.log(`${signal} received. Closing the API server.`);
  server.close(() => process.exit(0));
}

process.on("SIGINT", () => shutDown("SIGINT"));
process.on("SIGTERM", () => shutDown("SIGTERM"));
