const { Worker } = require("bullmq");

const redis = require("./redis");

const worker = new Worker(
    "email",

    async (job) => {

        console.log(
            `🟢 Worker 1 → Processing Job ${job.id}`
        );

        console.log(
            `📧 Sending email to ${job.data.email}`
        );

        // Simulate sending email
        await new Promise(resolve => {
            setTimeout(resolve, 2000);
        });

        console.log(
            `✅ Worker 1 → Email sent to ${job.data.email}`
        );
    },

    {
        connection: redis,

        concurrency: 1
    }
);

console.log("🚀 Worker 1 started");