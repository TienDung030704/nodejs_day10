const { prismaCodes, httpCodes } = require("../config/constant");
const isProduction = require("../utils/isProduction");
const {
  PrismaClientValidationError,
} = require("@prisma/client/runtime/client");

function ErrorHandle(error, req, res, next) {
  if (isProduction()) {
    return res.error("Server error.", 500);
  }

  if (error instanceof PrismaClientValidationError) {
    return res.error(
      {
        info: error,
        message: String(error),
      },
      500,
    );
  }
  if (error?.code === prismaCodes.duplicate) {
    return res.error({
      message: "Duplicate entry",
    });
  }
  res.error(error ?? "Server error", 500);
}
module.exports = ErrorHandle;
