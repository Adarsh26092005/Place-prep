import { useState } from 'react'
import { trackInterview } from '../utils/tracker'

const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Analyst', 'ML Engineer']

function Interview() {
    const [selectedRole, setSelectedRole] = useState('')
    const [started, setStarted] = useState(false)
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)

    const startInterview = async () => {
        if (!selectedRole) return
        setStarted(true)
        setMessages([])
        setLoading(true)
        const systemPrompt = `You are a technical interviewer conducting a placement interview for the role of ${selectedRole}. Ask one interview question at a time. After the candidate answers, give brief feedback (2-3 lines) on their answer, then ask the next question. Start by greeting the candidate and asking your first question. Keep questions relevant to ${selectedRole} role. Be encouraging but honest.`

        try {
            const res = await fetch('http://localhost:5000/api/interview', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system: systemPrompt,
                    messages: [{ role: 'user', content: `Please start the interview for ${selectedRole} position. Greet me and ask your first question.` }]
                })
            })
            const data = await res.json()
            console.log('Response:', data)
            if (data.reply) {
                setMessages([{ role: 'assistant', content: data.reply }])
            } else {
                setMessages([{ role: 'assistant', content: 'Error: ' + (data.error || 'No response') }])
            }
        } catch (err) {
            console.log('Fetch error:', err)
        }
        setLoading(false)
    }

    const sendAnswer = async () => {
        if (!input.trim()) return
        const newMessages = [...messages, { role: 'user', content: input }]
        setMessages(newMessages)
        setInput('')
        setLoading(true)

        try {
            const res = await fetch('http://localhost:5000/api/interview', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system: `You are a technical interviewer for ${selectedRole}. Give feedback on the answer then ask the next question.`,
                    messages: newMessages
                })
            })
            const data = await res.json()
            console.log('Response:', data)
            if (data.reply) {
                setMessages([...newMessages, { role: 'assistant', content: data.reply }])
                if (data.reply.includes('Interview complete')) {
                    const userMsgs = newMessages.filter(m => m.role === 'user').length
                    trackInterview(selectedRole, userMsgs, userMsgs)
                }
            } else {
                setMessages([...newMessages, { role: 'assistant', content: 'Error: ' + (data.error || 'No response') }])
            }
        } catch (err) {
            console.log('Error:', err)
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="max-w-3xl mx-auto">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Mock Interview</h2>
                    <p className="text-gray-500 mt-1">Practice with an AI interviewer and get instant feedback</p>
                </div>

                {!started ? (
                    <div className="bg-white rounded-2xl border border-gray-100 p-8">
                        <h3 className="font-semibold text-gray-700 mb-6 text-lg">Select your target role</h3>
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {roles.map(role => (
                                <button
                                    key={role}
                                    onClick={() => setSelectedRole(role)}
                                    className={`p-4 rounded-xl border text-sm font-medium text-left transition-all ${selectedRole === role ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-600 hover:border-purple-200'}`}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={startInterview}
                            disabled={!selectedRole}
                            className="w-full bg-purple-700 text-white py-3 rounded-xl font-medium hover:bg-purple-800 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Start Interview
                        </button>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-gray-100 flex flex-col" style={{ height: '70vh' }}>

                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-gray-800">{selectedRole} Interview</p>
                                <p className="text-xs text-gray-400">AI Interviewer • Live session</p>
                            </div>
                            <button
                                onClick={() => { setStarted(false); setMessages([]); setSelectedRole('') }}
                                className="text-sm text-gray-400 hover:text-red-500 border border-gray-200 px-3 py-1.5 rounded-lg"
                            >
                                End session
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-lg px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${msg.role === 'user' ? 'bg-purple-700 text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
                                        {msg.content && msg.content.split('**').map((part, j) =>
                                            j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                                        )}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-bl-none">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && sendAnswer()}
                                placeholder="Type your answer and press Enter..."
                                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400"
                            />
                            <button
                                onClick={sendAnswer}
                                disabled={loading || !input.trim()}
                                className="bg-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-purple-800 disabled:opacity-40"
                            >
                                Send
                            </button>
                        </div>

                    </div>
                )}
            </div>
        </div>
    )
}

export default Interview