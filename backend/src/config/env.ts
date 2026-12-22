
import "dotenv/config";  // Load environment variables from .env file
                         // shortcut for require('dotenv').config()
import { z } from "zod"; // Import the Zod library for schema validation

const envSchema = z.object({
  NODE_ENV: z.enum([
    "development",
    "production",
    "test"
  ]),

  PORT: z.coerce.number().int().positive(),

  CLIENT_URL: z.url(),

  MONGODB_URI: z.string().min(1),

  SESSION_SECRET: z.string().min(32),

  TOKEN_ENCRYPTION_KEY: z
    .string()
    .length(64) 
    .regex(/^[0-9a-fA-F]{64}$/),

  // GITHUB_CLIENT_ID: z.string().min(1),

  // GITHUB_CLIENT_SECRET: z.string().min(1),

  // GITHUB_CALLBACK_URL: z.url()
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment variables:");

  console.error(
    z.flattenError(result.error).fieldErrors
    //z.flattenError() converts Zod's validation errors into an organized object
  );

  process.exit(1);  // It immediately terminates the application with a non-zero exit code, indicating failure.
}

export const env = result.data;
