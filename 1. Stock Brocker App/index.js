import OpenAI from "openai"
import dotenv from "dotenv"

dotenv.config()
console.log("Key loaded:", process.env.OPENAI_API_KEY ? "YES" : "NO")
console.log("Key value:", process.env.OPENAI_API_KEY)

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    dangerouslyAllowBrowser: true    
})

const messages = [
    {
        role: 'system',
        content: 'You are a helpful general knowledge expert'
    },
    {
        role: 'user',
        content: 'Who won wimbledon?'
    }
]

const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: messages
})

console.log(response.choices[0].message.content)