import OpenAI from 'openai'
import dotenv from 'dotenv'

dotenv.config()
console.log("key loaded:", process.env.OPENAI_API_KEY ? "YES": "NO")
console.log("key value:", process.env.OPENAI_API_KEY)

const openai = new OpenAI ({
    apiKey: process.env.OPENAI_API_KEY,
    dangerouslyAllowBrowser: true    
})

const messages = [
    {
        role: 'system',
        content: 'You are a Quantum Physics Expert. The information should be understood by College students. Answer in 5 sentences'
    },
    {
        role: 'user',
        content: 'What is quantum physics?'
    }
]

const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: messages,
    //max_tokens: 20 (attribute to control length of response to save cost) 
})

console.log(response.choices[0].message.content)