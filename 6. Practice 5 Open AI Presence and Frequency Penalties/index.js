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
        content: `You are a helpful assistant that knows a lot about books`
    },
    {
        role: 'user',
        content: `Recommend me some books about learning to code`
    }
]

const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: messages,
    temperature: 1.1,
    presence_penalty: 0, // controls introduction of new topics and ideas.. ranges from -2 to 2
    frequency_penalty: 0 // controls repeating of words. ranges from -2 to 2
})

console.log(response.choices[0].message.content)