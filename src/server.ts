import app from './app';
import config from './config';
import { initDB } from './db';

const port = config.port;

async function main() {
    try {
        await initDB();

        app.listen(port, () => {
            console.log(`Example app listening on port ${port}`);
        });
    } catch (error) {
        console.error('An error occurred during startup:', error);
        process.exit(1);
    }
}

main();
