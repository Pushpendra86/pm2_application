export const ERROR_MESSAGE = {
  SERVER_ERROR: "Internal server error",
  VALIDATION_ERROR: "Validation failed",
  UNAUTHORIZED: "Unauthorized access",
  NOT_FOUND: "Resource not found"
} as const;

export const SUCCESS_MESSAGE = {
  CREATED: "Created successfully",
  UPDATED: "Updated successfully",
  DELETED: "Deleted successfully",
  FETCHED: "Data fetched successfully"
} as const;