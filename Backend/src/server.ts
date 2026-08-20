import dotenv from "dotenv";
import app from "./app";
import { testConnection } from "./config/database";

dotenv.config();

const PORT = Number(process.env.PORT) || 4000;
const MAX_RETRIES = 15;
const RETRY_DELAY_MS = 2000;

async function waitForDatabase(): Promise<void> {
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        try {
            await testConnection();
            return;
        } catch (err) {
            if (attempt === MAX_RETRIES) {
                throw err;
            }

            console.log(`Waiting for database... (${attempt}/${MAX_RETRIES})`);
            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
        }
    }
}

async function startServer() {
    try {
        await waitForDatabase();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    }
    catch (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
}

startServer();