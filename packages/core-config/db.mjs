/** @returns {{ connectionString: string }} */
export function getDbConfig() {
  return {
    connectionString: process.env.DATABASE_URL || "",
  };
}
