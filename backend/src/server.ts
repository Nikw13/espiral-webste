import app from "./app";
import { env } from "./config/env";

app.listen(env.PORT, () => {
  console.log(`Espiral API ejecutándose en http://localhost:${env.PORT}`);
  console.log(`Health check: http://localhost:${env.PORT}${env.API_PREFIX}/health`);
});
