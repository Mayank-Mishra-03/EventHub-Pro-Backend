class ApiError extends Error {
  constructor(statusCode, message = "Something went wrong", errorStack = []) {
    super(message);
    this.message = message;
    this.data = null;
    this.statusCode = statusCode;
    this.errorStack = errorStack;
    this.success = false;
  }
}

export default ApiError;
