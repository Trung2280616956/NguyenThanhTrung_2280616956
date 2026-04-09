const crypto = require("crypto");
const IdempotencyKey = require("../models/idempotency.model");
const AppError = require("../utils/appError");

async function enforceIdempotency(req, res, next) {
  try {
    const key = req.header("Idempotency-Key");
    if (!key) {
      return next(new AppError("Idempotency-Key header is required", 400));
    }

    // Tính hash của request: method + path + body
    const requestData = `${req.method}${req.path}${JSON.stringify(req.body)}`;
    const requestHash = crypto.createHash("sha256").update(requestData).digest("hex");

    // Kiểm tra key trong DB (chỉ lấy nếu chưa quá hạn)
    const existingEntry = await IdempotencyKey.findOne({ key });

    if (existingEntry) {
      // nếu bản ghi đã quá hạn, cho nó như chưa tồn tại
      if (existingEntry.expiresAt && existingEntry.expiresAt < new Date()) {
        // record khong hop le, xoa di va continue
        await IdempotencyKey.deleteOne({ _id: existingEntry._id });
      } else {
        // Nếu key còn hợp lệ và hash trùng, replay response
        if (existingEntry.requestHash === requestHash) {
          return res.status(existingEntry.statusCode).json(existingEntry.responseBody);
        } else {
          // Nếu hash khác, conflict
          return next(new AppError("Idempotency-Key conflict: payload differs for the same key", 409));
        }
      }
    }

    // Nếu chưa có key, lưu thông tin để sau này lưu response
    req.idempotency = { key, requestHash };
    return next();
  } catch (error) {
    return next(error);
  }
}

async function saveIdempotencyResponse(req, statusCode, body) {
  if (!req.idempotency) return; // Chỉ lưu nếu có idempotency info

  const { key, requestHash } = req.idempotency;
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // TTL 1 giờ

  await IdempotencyKey.create({
    key,
    method: req.method,
    path: req.path,
    requestHash,
    statusCode,
    responseBody: body,
    expiresAt,
  });
}

module.exports = {
  enforceIdempotency,
  saveIdempotencyResponse,
};
