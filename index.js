import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { ChatMistralAI } from "@langchain/mistralai";
import { HumanMessage } from "langchain";
const rl = readline.createInterface({ input, output });

const model = new ChatMistralAI({
  model: "mistral-small-latest",
  apiKey: process.env.MISTRAL_API_KEY
});

const message=[]

while (true) {
  const userInput = await rl.question("You: ");
message.push(new HumanMessage(userInput))
  const response = await model.invoke(message);

  console.log("AI:", response.content);
}

rl.close();