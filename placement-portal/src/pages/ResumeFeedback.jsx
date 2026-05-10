import { useState, useRef } from 'react'

function ResumeFeedback() {
    const [resumeText, setResumeText] = useState('')
    const [targetRole, setTargetRole] = useState('')
    const [loading, setLoading] = useState(false)
    const [extracting, setExtracting] = useState(false)
    const [feedback, setFeedback] = useState(null)
    const [fileName, setFileName] = useState('')
    const fileRef = useRef()

    const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Analyst', 'ML Engineer', 'DevOps Engineer', 'Android Developer', 'UI/UX Designer']

    const handleFileChange = async (e) => {
        const file = e.target.files[0]
        if (!file) return
        setFileName(file.name)
        setExtracting(true)

        try {
            if (file.name.endsWith('.docx') || file.name.endsWith('.doc')) {
                const mammoth = await import('mammoth')
                const arrayBuffer = await file.arrayBuffer()
                const result = await mammoth.extractRawText({ arrayBuffer })
                if (result.value && result.value.trim()) {
                    setResumeText(result.value)
                } else {
                    alert('Could not extract text from this DOCX file.')
                }
            } else if (file.type === 'application/pdf') {
                const formData = new FormData()
                formData.append('resume', file)
                const response = await fetch('http://localhost:5000/api/extract-pdf', {
                    method: 'POST',
                    body: formData
                })
                const data = await response.json()
                if (data.text && data.text.trim().length > 10) {
                    setResumeText(data.text.trim())
                    console.log('PDF extracted:', data.text.slice(0, 200))
                } else {
                    alert('Could not extract text from PDF. Please try DOCX format.')
                }
            } else {
                alert('Please upload a PDF or DOCX file only')
            }
        } catch (err) {
            console.error('File read error:', err)
            alert('Error reading file. Please try DOCX format instead.')
        }
        setExtracting(false)
    }

    const handleDrop = async (e) => {
        e.preventDefault()
        const file = e.dataTransfer.files[0]
        if (file) {
            const fakeEvent = { target: { files: [file] } }
            handleFileChange(fakeEvent)
        }
    }

    const analyzeResume = async () => {
        if (!resumeText.trim() || !targetRole) return
        setLoading(true)
        setFeedback(null)

        try {
            const res = await fetch('http://localhost:5000/api/resume-feedback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resumeText, targetRole })
            })
            const data = await res.json()
            console.log('Feedback data:', data)
            if (data.error) {
                alert('Error: ' + data.error)
            } else {
                setFeedback({
                    atsScore: data.atsScore || 0,
                    summary: data.summary || 'No summary available',
                    strengthCount: data.strengthCount || 0,
                    improvementCount: data.improvementCount || 0,
                    missingCount: data.missingCount || 0,
                    strengths: data.strengths || [],
                    improvements: data.improvements || [],
                    missingSkills: data.missingSkills || [],
                    suggestions: data.suggestions || [],
                    keywords: data.keywords || [],
                })
            }
        } catch (err) {
            console.log('Error:', err)
            alert('Server error. Make sure backend is running.')
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">AI Resume Feedback</h2>
                    <p className="text-gray-500 mt-1">Upload your resume and get instant AI suggestions, ATS score and improvements</p>
                </div>

                {!feedback ? (
                    <div className="grid grid-cols-2 gap-6">

                        {/* LEFT */}
                        <div className="space-y-5">
                            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                                <h3 className="font-semibold text-gray-700 mb-4">Select Target Role</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {roles.map(role => (
                                        <button key={role} onClick={() => setTargetRole(role)}
                                            className={`p-3 rounded-xl border text-sm text-left transition-all ${targetRole === role ? 'border-purple-500 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-600 hover:border-purple-200'}`}>
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                                <h3 className="font-semibold text-gray-700 mb-3">Tips for best results</h3>
                                <ul className="space-y-2 text-sm text-gray-500">
                                    <li>✅ Upload Word (.docx) file</li>
                                    <li>✅ Include all sections — education, skills, projects</li>
                                    <li>✅ Select the correct target role</li>
                                    <li>✅ Include your complete tech stack</li>
                                    <li>✅ Save your resume as .docx from Word</li>
                                </ul>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="space-y-5">
                            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                                <h3 className="font-semibold text-gray-700 mb-4">Upload Resume</h3>

                                {/* Drop Zone */}
                                <div
                                    onDrop={handleDrop}
                                    onDragOver={e => e.preventDefault()}
                                    onClick={() => fileRef.current.click()}
                                    className="border-2 border-dashed border-purple-200 rounded-2xl p-8 text-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all">
                                    <input ref={fileRef} type="file" accept=".docx" onChange={handleFileChange} className="hidden" />
                                    {extracting ? (
                                        <div>
                                            <p className="text-2xl mb-2">⏳</p>
                                            <p className="text-sm text-purple-600 font-medium">Reading your resume...</p>
                                        </div>
                                    ) : fileName ? (
                                        <div>
                                            <p className="text-3xl mb-2">📄</p>
                                            <p className="text-sm font-medium text-green-600">{fileName}</p>
                                            <p className="text-xs text-gray-400 mt-1">{resumeText.split(/\s+/).filter(Boolean).length} words extracted</p>
                                            <p className="text-xs text-purple-500 mt-2">Click to upload different file</p>
                                        </div>
                                    ) : (
                                        <div>
                                            <p className="text-4xl mb-3">📁</p>
                                            <p className="text-gray-600 font-medium text-sm">Drop your resume here</p>
                                            <p className="text-gray-400 text-xs mt-1">or click to browse</p>
                                            <p className="text-gray-400 text-xs mt-3">Supports DOCX (Word) files</p>
                                        </div>
                                    )}
                                </div>

                                {/* Preview extracted text */}
                                {resumeText && (
                                    <div className="mt-4">
                                        <p className="text-xs text-gray-400 mb-2">Extracted text preview:</p>
                                        <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-600 max-h-32 overflow-y-auto">
                                            {resumeText.slice(0, 300)}...
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={analyzeResume}
                                disabled={!resumeText.trim() || !targetRole || loading}
                                className="w-full bg-purple-700 text-white py-3 rounded-xl font-medium hover:bg-purple-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                                {loading ? '🤖 Analyzing your resume...' : '✨ Analyze Resume with AI'}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">

                        {/* ATS Score */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-gray-800 text-lg">Resume Analysis for {targetRole}</h3>
                                <button onClick={() => { setFeedback(null); setFileName(''); setResumeText('') }}
                                    className="text-sm text-purple-600 border border-purple-200 px-4 py-2 rounded-xl hover:bg-purple-50">
                                    ← Analyze Again
                                </button>
                            </div>

                            <div className="grid grid-cols-4 gap-4 mb-6">
                                <div className="text-center bg-purple-50 border border-purple-100 rounded-2xl p-4">
                                    <p className="text-4xl font-bold text-purple-700">{feedback.atsScore}</p>
                                    <p className="text-xs text-gray-500 mt-1">ATS Score</p>
                                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                        <div className={`h-2 rounded-full ${feedback.atsScore >= 70 ? 'bg-green-500' : feedback.atsScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                            style={{ width: `${feedback.atsScore}%` }} />
                                    </div>
                                </div>
                                <div className="text-center bg-green-50 border border-green-100 rounded-2xl p-4">
                                    <p className="text-4xl font-bold text-green-600">{feedback.strengthCount}</p>
                                    <p className="text-xs text-gray-500 mt-1">Strengths</p>
                                </div>
                                <div className="text-center bg-red-50 border border-red-100 rounded-2xl p-4">
                                    <p className="text-4xl font-bold text-red-500">{feedback.improvementCount}</p>
                                    <p className="text-xs text-gray-500 mt-1">Improvements</p>
                                </div>
                                <div className="text-center bg-yellow-50 border border-yellow-100 rounded-2xl p-4">
                                    <p className="text-4xl font-bold text-yellow-600">{feedback.missingCount}</p>
                                    <p className="text-xs text-gray-500 mt-1">Missing Skills</p>
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-xl p-4">
                                <p className="text-sm text-gray-700 leading-relaxed">{feedback.summary}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white rounded-2xl border border-gray-100 p-5">
                                <h4 className="font-semibold text-green-600 mb-4">✅ Strengths</h4>
                                <div className="space-y-2">
                                    {feedback.strengths.map((s, i) => (
                                        <div key={i} className="flex items-start gap-2 border border-green-500 rounded-xl px-3 py-2" style={{ backgroundColor: 'transparent' }}>
                                            <span className="text-green-500 mt-0.5">✓</span>
                                            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{s}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-5">
                                <h4 className="font-semibold text-red-500 mb-4">⚠️ Areas to Improve</h4>
                                <div className="space-y-2">
                                    {feedback.improvements.map((imp, i) => (
                                        <div key={i} className="flex items-start gap-2 border border-red-400 rounded-xl px-3 py-2" style={{ backgroundColor: 'transparent' }}>
                                            <span className="text-red-400 mt-0.5">!</span>
                                            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{imp}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-5">
                                <h4 className="font-semibold text-yellow-600 mb-4">🔧 Missing Skills for {targetRole}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {feedback.missingSkills.map((skill, i) => (
                                        <span key={i} className="bg-yellow-50 border border-yellow-200 text-yellow-700 text-xs px-3 py-1.5 rounded-full">
                                            + {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-100 p-5">
                                <h4 className="font-semibold text-blue-600 mb-4">💡 Action Items</h4>
                                <div className="space-y-2">
                                    {feedback.suggestions.map((s, i) => (
                                        <div key={i} className="flex items-start gap-2 border border-blue-400 rounded-xl px-3 py-2" style={{ backgroundColor: 'transparent' }}>
                                            <span className="text-blue-400 font-bold text-sm">{i + 1}</span>
                                            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{s}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-5">
                            <h4 className="font-semibold text-gray-700 mb-4">🔑 Keywords to Add for ATS</h4>
                            <div className="flex flex-wrap gap-2">
                                {feedback.keywords.map((kw, i) => (
                                    <span key={i} className="bg-purple-50 border border-purple-200 text-purple-700 text-xs px-3 py-1.5 rounded-full">
                                        {kw}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    )
}

export default ResumeFeedback