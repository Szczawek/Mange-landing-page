import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from "fs";

export default defineConfig({
    plugins: [react()],
    server: {
        https: {
            key:fs.readFileSync("./ssl/client.key"),
            cert:fs.readFileSync("./ssl/client.cert"),
        },
        open:true,
        host:"127.0.0.1",
        port:443,
    }
})
