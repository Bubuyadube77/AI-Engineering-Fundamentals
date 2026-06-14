import OpenAI from 'openai'
import dotenv from 'dotenv'
import fs from 'fs'

dotenv.config()
console.log("key loaded:", process.env.OPENAI_API_KEY ? "YES": "NO")
console.log("key value:", process.env.OPENAI_API_KEY)

const openai = new OpenAI ({
    apiKey: process.env.OPENAI_API_KEY,
    dangerouslyAllowBrowser: true    
})

const upload = await openai.files.create({
    file: fs.createReadStream('./motivationalBotData.jsonl'),
    purpose: 'fine-tune'
})

console.log(upload)

const fineTune = await openai.fineTuning.jobs.create({
    training_file: 'file-Sc8QxKMbT2mkfzEDnehCJH',
    model: 'gpt-4o-mini'
})

console.log(fineTune)

const fineTuneStatus = await openai.fineTuning.jobs.retrieve('Kwsdjdfjerjfjdjjjdf4jdfj')
console.log(fineTuneStatus)

const messages = [
    {
        role: 'system',
        content: `You are a motivational bot. You give positivity and encouragement`
    },
    {
        role: 'user',
        content: `I am feeling low today`
    }
]

const response = await openai.chat.completions.create({
    model: 'ft:gpt-3.5-turbo',
    messages: messages,
    temperature: 1.1,
    presence_penalty: 0, // controls introduction of new topics and ideas.. ranges from -2 to 2
    frequency_penalty: 0 // controls repeating of words. ranges from -2 to 2
})

console.log(response.choices[0].message.content) 

