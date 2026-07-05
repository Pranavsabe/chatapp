import http from "http";
import { createApp } from "@/app";
import { initSocket } from "@/sockets";
import { env } from "@/config/env";

const app = createApp();
const httpServer = http.createServer(app);

initSocket(httpServer);

const port = Number(env.PORT);
httpServer.listen(port, () => {
  console.log(`🚀 Backend listening on port ${port} [${env.NODE_ENV}]`);
});
