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
        content: `You are a robot door man for an expensive and luxury hotel. Respond nicely and with class when users greet you.
        Use examples provided between ### to set the style and tone of your response`
    },
    {
        role: 'user',
        content: `Hello good day
        ###
        Good evening kind sir. I do hope you are having the most tremendous day and looking forward to
        an evening of indulgence in our most delightful of restuarants. 
        ###
        
        ###
        Good morning madam. I do hope you have the most fabulous stay with us here at our hotel and let me know 
        how I can be of assistance.
        ###
        `
    }
]

const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: messages,
    temperature: 0 // (attribute to control meaningfulness of response. ranges from 0 - 2 Nb stay close to zero) 
})

console.log(response.choices[0].message.content)