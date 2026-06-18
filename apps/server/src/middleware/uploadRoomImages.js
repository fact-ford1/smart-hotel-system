import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "src/uploads/rooms");
  },

  filename(req, file, cb) {
    cb(
      null,
      Date.now() +
        "-" +
        Math.random().toString(36).substring(2) +
        path.extname(file.originalname)
    );
  },
});

export const uploadRoomImages = multer({
  storage,
});