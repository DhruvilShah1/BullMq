const queue = require("./queue");

const emails = [
    {
        name: "John",
        email: "john@gmail.com"
    },
    {
        name: "James",
        email: "james@gmail.com"
    },
    {
        name: "Robert",
        email: "robert@gmail.com"
    },
    {
        name: "Michael",
        email: "michael@gmail.com"
    },
    {
        name: "David",
        email: "david@gmail.com"
    },
    {
        name: "William",
        email: "william@gmail.com"
    },
    {
        name: "Richard",
        email: "richard@gmail.com"
    },
    {
        name: "Joseph",
        email: "joseph@gmail.com"
    },
    {
        name: "Thomas",
        email: "thomas@gmail.com"
    },
    {
        name: "Charles",
        email: "charles@gmail.com"
    },
    {
        name: "Daniel",
        email: "daniel@gmail.com"
    },
    {
        name: "Matthew",
        email: "matthew@gmail.com"
    },
    {
        name: "Anthony",
        email: "anthony@gmail.com"
    },
    {
        name: "Mark",
        email: "mark@gmail.com"
    },
    {
        name: "Donald",
        email: "donald@gmail.com"
    },
    {
        name: "Steven",
        email: "steven@gmail.com"
    },
    {
        name: "Paul",
        email: "paul@gmail.com"
    },
    {
        name: "Andrew",
        email: "andrew@gmail.com"
    },
    {
        name: "Joshua",
        email: "joshua@gmail.com"
    },
    {
        name: "Kenneth",
        email: "kenneth@gmail.com"
    },
    {
        name: "Kevin",
        email: "kevin@gmail.com"
    },
    {
        name: "Brian",
        email: "brian@gmail.com"
    },
    {
        name: "George",
        email: "george@gmail.com"
    },
    {
        name: "Edward",
        email: "edward@gmail.com"
    },
    {
        name: "Ronald",
        email: "ronald@gmail.com"
    },
    {
        name: "Timothy",
        email: "timothy@gmail.com"
    },
    {
        name: "Jason",
        email: "jason@gmail.com"
    },
    {
        name: "Jeffrey",
        email: "jeffrey@gmail.com"
    },
    {
        name: "Ryan",
        email: "ryan@gmail.com"
    },
    {
        name: "Jacob",
        email: "jacob@gmail.com"
    }
];

async function addEmails() {

    for (const person of emails) {

        const job = await queue.add(
            "send-email",
            {
                name: person.name,
                email: person.email
            } , {
                removeOnComplete : true
            }
        );

        console.log(
            `Job ${job.id} added → ${person.name} → ${person.email}`
        );
    }

    console.log("✅ All 30 emails added to queue");

    await queue.close();
}

addEmails();