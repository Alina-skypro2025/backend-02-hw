import "dotenv/config";
import { app } from "./app.js";
import { connectDb } from "./db.js";

const PORT = process.env.PORT || 3005;

async function bootstrap() {
  await connectDb();

  app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server started: http://127.0.0.1:${PORT}`);
  });
}

bootstrap().catch((e) => {
  console.error("Failed to start server:", e);
  process.exit(1);
});
