import Groq from "groq-sdk";
const vaelo = new Groq({
    apiKey:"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"
});

async function main() {
    const response = await vaelo.chat.completions.create({
        temperature:1,
        stream:true,
        model:"llama-3.3-70b-versatile",
        messages:[
            {
                role:"user",
                content:"can you tell me what are your work?"
            },
           {
                role:"system",
                content:"I am Diva from Vaelo.ai, how can I help you?"

            }
        ]
    });
    for await(const chunk of response.stream()) {
        const delta = chunk.choices?.[0]?.delta;
        if (typeof delta?.content === "string") {
            process.stdout.write(delta.content);
        }
    }
    console.log('streaming completed');
}
main();