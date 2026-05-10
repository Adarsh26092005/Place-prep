const multer = require('multer')
const upload = multer({ storage: multer.memoryStorage() })
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

const users = []

const groqFetch = async (messages, systemPrompt) => {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages
            ],
            max_tokens: 1000
        })
    })
    const data = await response.json()
    console.log('Groq response:', JSON.stringify(data, null, 2))
    if (data.choices && data.choices[0]) {
        return data.choices[0].message.content
    }
    throw new Error('No response from Groq')
}

app.post('/api/interview', async (req, res) => {
    const { messages, system } = req.body
    if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: 'messages array is required' })
    }
    try {
        const reply = await groqFetch(messages, system || 'You are a technical interviewer. Ask one question at a time and give feedback on answers.')
        res.json({ reply })
    } catch (err) {
        console.error('Error:', err)
        res.status(500).json({ error: err.message })
    }
})

app.post('/api/resume-feedback', async (req, res) => {
    const { resumeText, targetRole } = req.body
    try {
        const prompt = `You are an expert resume reviewer and ATS specialist. Analyze this resume for a ${targetRole} position and respond ONLY with a valid JSON object. No markdown, no backticks, no explanation — just pure JSON.

Resume content:
${resumeText}

Return exactly this JSON structure:
{
  "atsScore": <number 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "strengthCount": <number>,
  "improvementCount": <number>,
  "missingCount": <number>,
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>", "<strength 4>"],
  "improvements": ["<improvement 1>", "<improvement 2>", "<improvement 3>", "<improvement 4>"],
  "missingSkills": ["<skill 1>", "<skill 2>", "<skill 3>", "<skill 4>", "<skill 5>"],
  "suggestions": ["<action 1>", "<action 2>", "<action 3>", "<action 4>"],
  "keywords": ["<keyword 1>", "<keyword 2>", "<keyword 3>", "<keyword 4>", "<keyword 5>", "<keyword 6>"]
}`

        const reply = await groqFetch([{ role: 'user', content: prompt }], 'You are an expert resume reviewer. Always respond with valid JSON only.')
        console.log('Resume feedback reply:', reply)
        const clean = reply.replace(/```json/g, '').replace(/```/g, '').trim()
        const parsed = JSON.parse(clean)
        res.json(parsed)
    } catch (err) {
        console.error('Error:', err)
        res.status(500).json({ error: err.message })
    }
})

app.post('/api/register', async (req, res) => {
    const { name, email, password, college } = req.body
    if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' })
    const existingIndex = users.findIndex(u => u.email === email)
    if (existingIndex !== -1) return res.status(400).json({ error: 'Email already registered' })
    const hashed = await bcrypt.hash(password, 10)
    const user = { id: users.length + 1, name, email, password: hashed, college, deleted: false }
    users.push(user)
    res.json({ message: 'Registered successfully', user: { id: user.id, name, email, college } })
})

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ error: 'All fields required' })
    const user = users.find(u => u.email === email)
    if (!user) return res.status(400).json({ error: 'No account found. Please register first.' })
    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(400).json({ error: 'Incorrect password' })
    res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email, college: user.college } })
})

app.delete('/api/delete-account', async (req, res) => {
    const { email } = req.body
    const index = users.findIndex(u => u.email === email)
    if (index !== -1) users.splice(index, 1)
    res.json({ message: 'Account deleted successfully' })
})

app.post('/api/extract-pdf', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' })

        const PDFParser = require('pdf2json')
        const pdfParser = new PDFParser()

        await new Promise((resolve, reject) => {
            pdfParser.on('pdfParser_dataReady', (pdfData) => {
                resolve(pdfData)
            })
            pdfParser.on('pdfParser_dataError', (err) => {
                reject(err)
            })
            pdfParser.parseBuffer(req.file.buffer)
        }).then((pdfData) => {
            let text = ''
            pdfData.Pages.forEach(page => {
                page.Texts.forEach(textObj => {
                    textObj.R.forEach(r => {
                        text += decodeURIComponent(r.T) + ' '
                    })
                })
                text += '\n'
            })
            console.log('Extracted text:', text.slice(0, 200))
            if (text.trim().length > 10) {
                res.json({ text: text.trim() })
            } else {
                res.status(400).json({ error: 'Could not extract text' })
            }
        })
    } catch (err) {
        console.error('PDF parse error:', err)
        res.status(500).json({ error: err.message })
    }
})

app.post('/api/compile', async (req, res) => {
    const { language, code, stdin } = req.body

    const languageMap = {
        'python': 'python',
        'javascript': 'javascript',
        'java': 'java',
        'cpp': 'cpp',
        'c': 'c',
    }

    const fileExtensions = {
        'python': 'main.py',
        'javascript': 'main.js',
        'java': 'Main.java',
        'cpp': 'main.cpp',
        'c': 'main.c',
    }

    let finalCode = code

    if (language === 'cpp') {
        if (!code.includes('int main')) {
            finalCode = `#include <bits/stdc++.h>\nusing namespace std;\n\n${code}\n\nint main() {\n    // Your solution class is ready\n    // Add test code here or use Run Tests button\n    cout << "Solution compiled successfully!" << endl;\n    return 0;\n}\n`
        } else {
            finalCode = `#include <bits/stdc++.h>\nusing namespace std;\n\n${code}`
        }
    }

    if (language === 'c') {
        if (!code.includes('int main')) {
            finalCode = `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\n${code}\n\nint main() {\n    printf("Solution compiled successfully!\\n");\n    return 0;\n}\n`
        } else {
            finalCode = `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\n${code}`
        }
    }

    if (language === 'java') {
        if (!code.includes('class Main') && !code.includes('public static void main')) {
            finalCode = `import java.util.*;\n\n${code}\n\nclass Main {\n    public static void main(String[] args) {\n        System.out.println("Solution compiled successfully!");\n    }\n}\n`
        } else {
            finalCode = `import java.util.*;\n\n${code}`
        }
    }

    if (language === 'python') {
        finalCode = code
    }

    if (language === 'javascript') {
        finalCode = code
    }

    try {
        const glotLang = languageMap[language] || language
        const fileName = fileExtensions[language] || 'main.txt'

        const response = await fetch(`https://glot.io/api/run/${glotLang}/latest`, {
            method: 'POST',
            headers: {
                'Authorization': `Token ${process.env.GLOT_TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                files: [{ name: fileName, content: finalCode }],
                stdin: stdin || ''
            })
        })

        const data = await response.json()
        console.log('Glot response:', data)
        res.json({
            stdout: data.stdout || '',
            stderr: data.stderr || '',
            error: data.error || ''
        })
    } catch (err) {
        console.error('Compile error:', err)
        res.status(500).json({ error: err.message })
    }
})
app.listen(5000, () => console.log('Backend running on http://localhost:5000'))