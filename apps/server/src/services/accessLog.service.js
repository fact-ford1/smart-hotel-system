import AccessLog from "../models/AccessLog.js";
import { getIO } from "../sockets/index.js";

export async function recordAccessLog(payload) {
  const log = await AccessLog.create(payload);
  const io = getIO();

  if (io) {
    io.emit("access-log", log);
  }

  return log;
}
