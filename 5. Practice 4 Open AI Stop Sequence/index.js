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
    stop: ['6.'] // (attribute to control number of items in the list) 
})

console.log(response.choices[0].message.content)