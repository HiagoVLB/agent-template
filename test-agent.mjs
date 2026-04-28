

async function run() {
    const GATEWAY_URL = "http://localhost:3000/invoke";
    const USER_INPUT = "What is the price of the X1 Electric and can I get a test drive?";

    const payload = {
        message: USER_INPUT,
        context: {
            channel: "web",
            language: "en",
            chatlayer: {
                botId: "test-bot",
                sessionId: "session-123",
                region: "EU",
                nextDialogState: "action_123",
                version: "DRAFT"
            }
        }
    };

    console.log(">>> Sending request to", GATEWAY_URL);
    console.log(">>> User input:", USER_INPUT);
    
    try {
        const response = await fetch(GATEWAY_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer TEST_TOKEN",
                "x-conversation-id": "test-convo-id"
            },
            body: JSON.stringify(payload)
        });

        const body = await response.text();
        console.log(`<<< ${response.status} ${response.statusText}`);
        try {
            console.log(JSON.stringify(JSON.parse(body), null, 2));
        } catch {
            console.log(body);
        }
    } catch (e) {
        console.error("Fetch failed:", e.message);
    }
}

run().catch(console.error);
