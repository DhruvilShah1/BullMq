const { Worker } = require("bullmq");

const redis = require("./redis");

const worker = new Worker(
    "email",

    async (job) => {

        console.log(
            `🔵 Worker 2 → Processing Job ${job.id}`
        );

        console.log(
            `📧 Sending email to ${job.data.email}`
        );

        await new Promise(resolve => {
            setTimeout(resolve, 2000);
        });

        console.log(
            `✅ Worker 2 → Email sent to ${job.data.email}`
        );
    },

    {
        connection: redis,

        concurrency: 1
    }
);

worker.on('completed' , (job) => {
    console.log(`✅ Job ${job.id} completed`);
})

console.log("🚀 Worker 2 started");
