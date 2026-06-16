import OpenAI from 'openai'
 
// Vite injects this at build time from your .env file
// Create a .env file in your project root with: VITE_OPENAI_API_KEY=sk-...
const apiKey = import.meta.env.VITE_OPENAI_API_KEY
 
console.log("Key loaded:", apiKey ? "YES" : "NO")
 
const openai = new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true
})

const res = await fetch('https://api.openai.com/v1/models', {
    headers: { 'Authorization': `${apiKey}` }
})
const data = await res.json()
console.log(data)
 
const outputImg = document.getElementById('output-img')
const submitBtn = document.getElementById('submit-btn')
 
submitBtn.addEventListener("click", () => {
    const prompt = document.getElementById('instruction').value.trim()
 
    if (!prompt) {
        outputImg.innerHTML = `<p class="placeholder" style="color: #c0392b;">Please enter a description first.</p>`
        return
    }
 
    generateImage(prompt)
})
 
async function generateImage(prompt) {
    const size = document.getElementById('size-select').value
 
    // Show loading state
    submitBtn.disabled = true
    submitBtn.textContent = 'Generating...'
    outputImg.innerHTML = `<p class="placeholder">Working on it — this can take 10–20 seconds...</p>`
 
    try {
        const response = await openai.images.generate({
            model: 'dall-e-2',
            prompt: prompt,
            n: 1,
            size: '1024x1024'
        })
 
        const imgUrl = response.data[0].url
        outputImg.innerHTML = `<img src="${imgUrl}" alt="${prompt}">`
 
    } catch (err) {
        console.error("Image generation failed:", err)
        outputImg.innerHTML = `<p class="placeholder" style="color: #c0392b;">Error: ${err.message}</p>`
 
    } finally {
        submitBtn.disabled = false
        submitBtn.textContent = 'Generate image'
    }
}