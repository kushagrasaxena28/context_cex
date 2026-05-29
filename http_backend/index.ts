import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import { appRouter } from './src/routes';
import { redis } from './src/redis';


const app: Express = express()

await redis.connect();
void redis.listenForEngineResponses();


app.use(express.json())
  .use(cors())

app.get("/health", async (_req, res) => {
  await redis.ping();
  res.json({ ok: true });
});

app.use('/api', appRouter);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({
    error: err instanceof Error ? err.message : "internal_server_error",
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Backend running on http://localhost:${process.env.PORT}`);
});


