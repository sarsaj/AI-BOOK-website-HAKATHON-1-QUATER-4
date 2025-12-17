import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { GeneratedConfig } from "better-auth/types";

console.log("DB Config:", {
    hasUrl: !!process.env.NEON_DB_URL,
    urlPrefix: process.env.NEON_DB_URL?.substring(0, 15),
    isLocalhost: process.env.NODE_ENV !== 'production',
});

// Use SQLite for local development, PostgreSQL for production
let authConfig: GeneratedConfig;

if (process.env.NODE_ENV === 'production' || process.env.USE_POSTGRES === 'true') {
    console.log("Using PostgreSQL database");
    authConfig = {
        database: new Pool({
            connectionString: process.env.NEON_DB_URL,
        }),
        emailAndPassword: {
            enabled: true,
        },
        user: {
            additionalFields: {
                softwareBackground: {
                    type: "string",
                    required: false,
                    input: true,
                },
                hardwareBackground: {
                    type: "string",
                    required: false,
                    input: true,
                },
            },
        },
    };
} else {
    console.log("Using SQLite database for local development");
    authConfig = {
        database: {
            provider: "sqlite",
            url: "sqlite:./dev.db", // Local SQLite file
        },
        emailAndPassword: {
            enabled: true,
        },
        user: {
            additionalFields: {
                softwareBackground: {
                    type: "string",
                    required: false,
                    input: true,
                },
                hardwareBackground: {
                    type: "string",
                    required: false,
                    input: true,
                },
            },
        },
    };
}

export const auth = betterAuth(authConfig);
