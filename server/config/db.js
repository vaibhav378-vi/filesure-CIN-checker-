// Database is intentionally not required for this project.
// CIN and LLPIN format validation is stateless.
// Add a database only if persistent history is required later.

export default function databaseNotRequired() {
  return {
    connected: false,
    message: "Database is not required for format validation."
  };
}
