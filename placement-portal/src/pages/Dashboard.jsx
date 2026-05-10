import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getProgress } from '../utils/tracker'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function Dashboard() {
    const stored = JSON.parse(localStorage.getItem('user') || 'null')
    const navigate = useNavigate()
    useEffect(() => {
        if (!stored) navigate('/login')
    }, [])

    const p = getProgress()

    const renderHeatmap = () => {
        const activity = p.activity || {}
        const today = new Date()
        const days = []
        for (let i = 364; i >= 0; i--) {
            const d = new Date(today)
            d.setDate(d.getDate() - i)
            const key = d.toISOString().split('T')[0]
            days.push({ date: key, count: activity[key] || 0, display: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) })
        }
        return days
    }

    const heatmapDays = renderHeatmap()
    const totalSolvedThisYear = heatmapDays.reduce((a, b) => a + b.count, 0)
    const activeDays = heatmapDays.filter(d => d.count > 0).length
    const maxStreak = (() => {
        let max = 0, curr = 0
        heatmapDays.forEach(d => {
            if (d.count > 0) { curr++; max = Math.max(max, curr) }
            else curr = 0
        })
        return max
    })()

    const getColor = (count) => {
        if (count === 0) return 'bg-gray-100'
        if (count === 1) return 'bg-green-200'
        if (count === 2) return 'bg-green-300'
        if (count === 3) return 'bg-green-400'
        if (count === 4) return 'bg-green-500'
        return 'bg-green-600'
    }

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const [hoveredDay, setHoveredDay] = useState(null)

    const [showDeleteModal, setShowDeleteModal] = useState(false)

    const deleteAccount = async () => {
        const user = JSON.parse(localStorage.getItem('user') || 'null')
        if (user) {
            await fetch('http://localhost:5000/api/delete-account', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: user.email })
            })
            localStorage.removeItem(`placeprep_progress_${user.email}`)
        }
        localStorage.removeItem('user')
        navigate('/')
        window.location.reload()
    }

    const dsaSolvedIds = Object.values(p.dsa)
        .filter(d => d.status === 'solved')
        .map(d => d.id)

    const allProblems = {
        Arrays: [
            { id: 1, difficulty: 'Easy' }, { id: 2, difficulty: 'Medium' }, { id: 3, difficulty: 'Easy' },
            { id: 4, difficulty: 'Easy' }, { id: 5, difficulty: 'Medium' }, { id: 6, difficulty: 'Medium' },
        ],
        Strings: [
            { id: 7, difficulty: 'Easy' }, { id: 8, difficulty: 'Easy' }, { id: 9, difficulty: 'Medium' },
            { id: 10, difficulty: 'Easy' }, { id: 11, difficulty: 'Easy' }, { id: 12, difficulty: 'Easy' },
        ],
        'Linked List': [
            { id: 13, difficulty: 'Easy' }, { id: 14, difficulty: 'Medium' },
            { id: 15, difficulty: 'Easy' }, { id: 16, difficulty: 'Medium' },
        ],
        Trees: [
            { id: 17, difficulty: 'Easy' }, { id: 18, difficulty: 'Medium' },
            { id: 19, difficulty: 'Easy' }, { id: 20, difficulty: 'Medium' },
        ],
        'Dynamic Programming': [
            { id: 21, difficulty: 'Easy' }, { id: 22, difficulty: 'Easy' },
            { id: 23, difficulty: 'Medium' }, { id: 24, difficulty: 'Medium' },
        ],
        Sorting: [
            { id: 25, difficulty: 'Easy' }, { id: 26, difficulty: 'Medium' }, { id: 27, difficulty: 'Medium' },
        ],
        Recursion: [
            { id: 28, difficulty: 'Easy' }, { id: 29, difficulty: 'Medium' }, { id: 30, difficulty: 'Medium' },
        ],
        Graphs: [
            { id: 31, difficulty: 'Medium' }, { id: 32, difficulty: 'Medium' },
            { id: 33, difficulty: 'Medium' }, { id: 34, difficulty: 'Medium' },
        ],
        'Binary Search': [
            { id: 35, difficulty: 'Easy' }, { id: 36, difficulty: 'Medium' },
            { id: 37, difficulty: 'Medium' }, { id: 38, difficulty: 'Medium' }, { id: 39, difficulty: 'Easy' },
        ],
        'Stack & Queue': [
            { id: 40, difficulty: 'Medium' }, { id: 41, difficulty: 'Easy' },
            { id: 42, difficulty: 'Medium' }, { id: 43, difficulty: 'Easy' }, { id: 44, difficulty: 'Hard' },
        ],
        Hashing: [
            { id: 45, difficulty: 'Easy' }, { id: 46, difficulty: 'Medium' },
            { id: 47, difficulty: 'Medium' }, { id: 48, difficulty: 'Medium' },
        ],
        'Two Pointers': [
            { id: 49, difficulty: 'Medium' }, { id: 50, difficulty: 'Medium' },
            { id: 51, difficulty: 'Easy' }, { id: 52, difficulty: 'Hard' },
        ],
        Backtracking: [
            { id: 53, difficulty: 'Medium' }, { id: 54, difficulty: 'Medium' },
            { id: 55, difficulty: 'Medium' }, { id: 56, difficulty: 'Hard' },
        ],
    }

    const profile = {
        name: stored?.name || 'Guest',
        college: stored?.college || 'Not specified',
        avatar: stored?.name ? stored.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'GU',
    }

    const dsaEntries = Object.values(p.dsa)
    const dsaSolved = dsaEntries.filter(d => d.status === 'solved').length
    const dsaImproved = dsaEntries.filter(d => d.improved).length
    const dsaAttempted = dsaEntries.length

    const aptitudeEntries = Object.values({ ...p.aptitude.Quantitative, ...p.aptitude.Reasoning, ...p.aptitude.Verbal })
    const aptitudeCorrect = aptitudeEntries.filter(a => a.correct).length
    const aptitudeImproved = aptitudeEntries.filter(a => a.improved).length
    const aptitudeAttempted = aptitudeEntries.length

    const interviewsDone = [...new Set(p.interviews.map(i => i.role))].length
    const jobsApplied = p.jobs_applied.length

    const dsaTopics = [
        { topic: 'Arrays', ids: [1, 2, 3, 4, 5, 6] },
        { topic: 'Strings', ids: [7, 8, 9, 10, 11, 12] },
        { topic: 'Linked List', ids: [13, 14, 15, 16] },
        { topic: 'Trees', ids: [17, 18, 19, 20] },
        { topic: 'Dynamic Programming', ids: [21, 22, 23, 24] },
        { topic: 'Sorting', ids: [25, 26, 27] },
        { topic: 'Binary Search', ids: [35, 36, 37, 38, 39] },
        { topic: 'Stack & Queue', ids: [40, 41, 42, 43, 44] },
        { topic: 'Hashing', ids: [45, 46, 47, 48] },
        { topic: 'Two Pointers', ids: [49, 50, 51, 52] },
        { topic: 'Backtracking', ids: [53, 54, 55, 56] },
    ].map(t => ({
        topic: t.topic,
        total: t.ids.length,
        solved: t.ids.filter(id => p.dsa[id]?.status === 'solved').length,
        attempted: t.ids.filter(id => p.dsa[id]).length,
    }))

    const aptitudeBreakdown = ['Quantitative', 'Reasoning', 'Verbal'].map(topic => {
        const entries = Object.values(p.aptitude[topic] || {})
        return {
            topic,
            correct: entries.filter(e => e.correct).length,
            attempted: entries.length,
            total: 10,
            improved: entries.filter(e => e.improved).length,
        }
    })

    const overallScore = Math.round(
        (p.resume_built ? 20 : 0) +
        Math.min((interviewsDone / 5) * 20, 20) +
        Math.min((dsaSolved / 18) * 20, 20) +
        Math.min((aptitudeCorrect / 30) * 20, 20) +
        Math.min((jobsApplied / 5) * 20, 20)
    )

    const recentActivity = [
        ...p.interviews.slice(-3).map(i => ({ icon: '🎤', action: `${i.role} Interview`, detail: `${i.questionsAnswered} questions answered`, date: i.date })),
        ...dsaEntries.slice(-3).map(d => ({ icon: '💻', action: `DSA: ${d.title}`, detail: d.status === 'solved' ? '✅ Solved' : '❌ Attempted', date: d.lastAttempt })),
        ...aptitudeEntries.slice(-3).map(a => ({ icon: '🧠', action: 'Aptitude Question', detail: a.correct ? '✅ Correct' : '❌ Wrong', date: a.lastAttempt })),
        ...p.jobs_applied.slice(-2).map(j => ({ icon: '💼', action: `Applied: ${j.title}`, detail: j.company, date: j.date })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6)

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
                        <p className="text-gray-500 mt-1">Your real-time placement preparation progress</p>
                    </div>
                    <button
                        onClick={() => setShowDeleteModal(true)}
                        className="text-sm text-red-500 border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition-all">
                        🗑️ Delete Account
                    </button>
                </div>

                {showDeleteModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
                        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
                            <div className="text-center">
                                <p className="text-5xl mb-4">⚠️</p>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Account?</h3>
                                <p className="text-gray-500 text-sm mb-2">Are you sure you want to delete your account?</p>
                                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-6 text-left">
                                    <p className="text-red-600 text-sm font-medium mb-1">This will permanently delete:</p>
                                    <ul className="text-red-500 text-xs space-y-1">
                                        <li>• All your DSA progress and solved problems</li>
                                        <li>• All aptitude test scores</li>
                                        <li>• All interview history</li>
                                        <li>• All job applications</li>
                                        <li>• Your resume data</li>
                                        <li>• Your account credentials</li>
                                    </ul>
                                </div>
                                <p className="text-gray-400 text-xs mb-6">You can register again with the same email after deletion.</p>
                                <div className="flex gap-3">
                                    <button onClick={() => setShowDeleteModal(false)}
                                        className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-50">
                                        Cancel
                                    </button>
                                    <button onClick={deleteAccount}
                                        className="flex-1 bg-red-500 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-red-600">
                                        Yes, Delete Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ROW 1 */}
                <div className="grid grid-cols-3 gap-6 mb-6">

                    {/* LEFT - Profile */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 text-center flex flex-col justify-center">
                        <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                            {profile.avatar}
                        </div>
                        <h3 className="font-bold text-gray-800 text-lg">{profile.name}</h3>
                        <p className="text-gray-500 text-sm">{profile.college}</p>
                        <div className="mt-5">
                            <p className="text-xs text-gray-400 mb-2">Placement Readiness</p>
                            <div className="w-full bg-gray-100 rounded-full h-3 mb-1">
                                <div className="bg-purple-600 h-3 rounded-full transition-all" style={{ width: `${overallScore}%` }} />
                            </div>
                            <p className="text-2xl font-bold text-purple-700 mt-2">{overallScore}%</p>
                        </div>
                    </div>

                    {/* MIDDLE - 4 Stats */}
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: 'Interviews Done', value: interviewsDone, total: Math.max(interviewsDone, 5), icon: '🎤', color: 'text-blue-600' },
                            { label: 'DSA Solved', value: dsaSolved, total: 56, icon: '💻', color: 'text-green-600', sub: `${dsaAttempted} attempted` },
                            { label: 'Jobs Applied', value: jobsApplied, total: 8, icon: '💼', color: 'text-yellow-600' },
                            { label: 'Aptitude Score', value: aptitudeCorrect, total: 30, icon: '🧠', color: 'text-purple-600', sub: `${aptitudeAttempted} attempted` },
                        ].map(stat => (
                            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-3">
                                    <p className="text-xs text-gray-400">{stat.label}</p>
                                    <span className="text-lg">{stat.icon}</span>
                                </div>
                                <div>
                                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}<span className="text-xs text-gray-400 font-normal">/{stat.total}</span></p>
                                    {stat.sub && <p className="text-xs text-gray-400 mt-1">{stat.sub}</p>}
                                    <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                                        <div className={`h-1.5 rounded-full bg-current ${stat.color}`}
                                            style={{ width: `${Math.min((stat.value / stat.total) * 100, 100)}%` }} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* RIGHT - DSA Difficulty Chart */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-5">
                        <p className="font-semibold text-gray-700 text-sm mb-4">DSA Solved by Difficulty</p>
                        {dsaSolvedIds.length === 0 ? (
                            <div className="h-60 flex items-center justify-center">
                                <p className="text-xs text-gray-400">Solve problems to see chart!</p>
                            </div>
                        ) : (
                            <>
                                <ResponsiveContainer width="100%" height={200}>
                                    <PieChart>
                                        <Pie
                                            data={[
                                                { name: 'Easy', value: dsaSolvedIds.filter(id => Object.values(allProblems).flat().find(p => p.id === id)?.difficulty === 'Easy').length },
                                                { name: 'Medium', value: dsaSolvedIds.filter(id => Object.values(allProblems).flat().find(p => p.id === id)?.difficulty === 'Medium').length },
                                                { name: 'Hard', value: dsaSolvedIds.filter(id => Object.values(allProblems).flat().find(p => p.id === id)?.difficulty === 'Hard').length },
                                            ].filter(d => d.value > 0)}
                                            cx="50%" cy="50%"
                                            innerRadius={50} outerRadius={80}
                                            paddingAngle={3} dataKey="value"
                                        >
                                            <Cell fill="#22c55e" />
                                            <Cell fill="#eab308" />
                                            <Cell fill="#ef4444" />
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="grid grid-cols-3 gap-2 mt-2">
                                    {[
                                        { label: 'Easy', color: 'text-green-600 bg-green-50 border-green-100', value: dsaSolvedIds.filter(id => Object.values(allProblems).flat().find(p => p.id === id)?.difficulty === 'Easy').length },
                                        { label: 'Medium', color: 'text-yellow-600 bg-yellow-50 border-yellow-100', value: dsaSolvedIds.filter(id => Object.values(allProblems).flat().find(p => p.id === id)?.difficulty === 'Medium').length },
                                        { label: 'Hard', color: 'text-red-600 bg-red-50 border-red-100', value: dsaSolvedIds.filter(id => Object.values(allProblems).flat().find(p => p.id === id)?.difficulty === 'Hard').length },
                                    ].map(d => (
                                        <div key={d.label} className={`text-center rounded-xl border px-3 py-2 ${d.color}`}>
                                            <p className="text-xl font-bold">{d.value}</p>
                                            <p className="text-xs">{d.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* ROW 2 */}
                <div className="grid grid-cols-3 gap-6 mb-6">

                    {/* LEFT - Improvements + Recent Activity */}
                    <div className="flex flex-col gap-5 h-[570px]">
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 h-44 flex flex-col">
                            <p className="font-semibold text-gray-700 text-sm mb-3">🏆 Improvements</p>
                            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                                {dsaImproved > 0 && (
                                    <div className="bg-green-50 border border-green-200 rounded-xl px-3 py-2 text-xs text-green-700">
                                        💻 Improved {dsaImproved} DSA problem{dsaImproved > 1 ? 's' : ''}!
                                    </div>
                                )}
                                {aptitudeImproved > 0 && (
                                    <div className="bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 text-xs text-blue-700">
                                        🧠 Got {aptitudeImproved} aptitude question{aptitudeImproved > 1 ? 's' : ''} right after retry!
                                    </div>
                                )}
                                {interviewsDone >= 3 && (
                                    <div className="bg-purple-50 border border-purple-200 rounded-xl px-3 py-2 text-xs text-purple-700">
                                        🎤 Completed {interviewsDone} mock interviews!
                                    </div>
                                )}
                                {p.resume_built && (
                                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-3 py-2 text-xs text-yellow-700">
                                        📄 Resume built and ready!
                                    </div>
                                )}
                                {dsaImproved === 0 && aptitudeImproved === 0 && interviewsDone === 0 && !p.resume_built && (
                                    <p className="text-xs text-gray-400 text-center py-2">Start practicing to earn badges!</p>
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex-1 flex flex-col">
                            <p className="font-semibold text-gray-700 text-sm mb-3">Recent Activity</p>
                            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                                {recentActivity.length === 0 ? (
                                    <p className="text-xs text-gray-400 text-center py-3">No activity yet. Start practicing!</p>
                                ) : (
                                    recentActivity.map((activity, i) => (
                                        <div key={i} className="flex gap-3 items-start">
                                            <span className="text-lg">{activity.icon}</span>
                                            <div>
                                                <p className="text-sm text-gray-700 font-medium">{activity.action}</p>
                                                <p className="text-xs text-gray-400">{activity.detail} • {new Date(activity.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* MIDDLE - Aptitude + Interview History */}
                    <div className="flex flex-col gap-5 h-[570px]">
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 h-56 flex flex-col">
                            <p className="font-semibold text-gray-700 text-sm mb-3">Aptitude Breakdown</p>
                            <div className="flex-1 overflow-y-auto pr-1">
                                {aptitudeBreakdown.map(({ topic, correct, attempted, total, improved }) => (
                                    <div key={topic} className="mb-3">
                                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                                            <span>{topic}</span>
                                            <span className="flex items-center gap-2">
                                                {improved > 0 && <span className="text-green-500">↑{improved} improved</span>}
                                                <span>{correct}/{total} correct • {attempted} attempted</span>
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${(correct / total) * 100}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Link to="/aptitude" className="text-xs text-purple-600 hover:underline mt-2">Reattempt questions →</Link>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex-1 flex flex-col">
                            <div className="flex justify-between items-center mb-3">
                                <p className="font-semibold text-gray-700 text-sm">Interview History</p>
                                <Link to="/interview" className="text-xs text-purple-600 hover:underline">Practice again →</Link>
                            </div>
                            <div className="overflow-y-auto space-y-2 pr-1 h-full max-h-64">
                                {p.interviews.length === 0 ? (
                                    <p className="text-xs text-gray-400 text-center py-3">No interviews yet. Start practicing!</p>
                                ) : (
                                    p.interviews.slice().reverse().map((interview, i) => (
                                        <div key={i} className="flex justify-between items-center border border-gray-100 rounded-xl px-3 py-2">
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">{interview.role}</p>
                                                <p className="text-xs text-gray-400">{new Date(interview.date).toLocaleDateString()}</p>
                                            </div>
                                            <span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full">
                                                {interview.questionsAnswered} Qs
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT - DSA Progress + Jobs Applied */}
                    <div className="flex flex-col gap-5 h-[570px]">
                        <div className="bg-white rounded-2xl border border-gray-100 p-5 h-80 flex flex-col">
                            <div className="flex justify-between items-center mb-3">
                                <p className="font-semibold text-gray-700 text-sm">DSA Progress</p>
                                <Link to="/dsa" className="text-xs text-purple-600 hover:underline">Practice →</Link>
                            </div>
                            <div className="flex-1 overflow-y-auto pr-1">
                                {dsaTopics.map(t => (
                                    <div key={t.topic} className="mb-3">
                                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                                            <span>{t.topic}</span>
                                            <span>{t.solved}/{t.total} solved • {t.attempted} attempted</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(t.solved / t.total) * 100}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 p-5 h-56 flex flex-col">
                            <div className="flex justify-between items-center mb-3">
                                <p className="font-semibold text-gray-700 text-sm">Jobs Applied</p>
                                <Link to="/jobs" className="text-xs text-purple-600 hover:underline">Browse more →</Link>
                            </div>
                            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                                {p.jobs_applied.length === 0 ? (
                                    <p className="text-xs text-gray-400 text-center py-3">No applications yet!</p>
                                ) : (
                                    p.jobs_applied.slice().reverse().map((job, i) => (
                                        <div key={i} className="flex justify-between items-center border border-gray-100 rounded-xl px-3 py-2">
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">{job.title}</p>
                                                <p className="text-xs text-gray-400">{job.company}</p>
                                            </div>
                                            <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">Applied</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Full Width Heatmap */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 mt-6">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <p className="font-semibold text-gray-700">DSA Activity Heatmap</p>
                            <p className="text-xs text-gray-400 mt-0.5">{totalSolvedThisYear} problems solved this year • {activeDays} active days • 🔥 Max streak: {maxStreak} days</p>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-xs text-gray-400">Less</span>
                            {['bg-gray-100', 'bg-green-200', 'bg-green-300', 'bg-green-400', 'bg-green-500', 'bg-green-600'].map((c, i) => (
                                <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
                            ))}
                            <span className="text-xs text-gray-400">More</span>
                        </div>
                    </div>

                    {/* Month labels */}
                    <div className="mb-1 ml-8">
                        <div className="flex">
                            {Array.from({ length: 53 }).map((_, weekIndex) => {
                                const dayIndex = weekIndex * 7
                                if (dayIndex >= heatmapDays.length) return null
                                const date = new Date(heatmapDays[dayIndex].date)
                                const isFirstWeekOfMonth = date.getDate() <= 7
                                return (
                                    <div key={weekIndex} className="w-4 text-xs text-gray-400 shrink-0">
                                        {isFirstWeekOfMonth ? date.toLocaleDateString('en-US', { month: 'short' }) : ''}
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Grid with day labels */}
                    <div className="flex gap-2">
                        <div className="flex flex-col gap-0.5 text-xs text-gray-400 mt-0.5">
                            <div className="h-3.5">Mon</div>
                            <div className="h-3.5"></div>
                            <div className="h-3.5">Wed</div>
                            <div className="h-3.5"></div>
                            <div className="h-3.5">Fri</div>
                            <div className="h-3.5"></div>
                            <div className="h-3.5">Sun</div>
                        </div>

                        <div className="flex gap-0.5 flex-1">
                            {Array.from({ length: 53 }).map((_, weekIndex) => (
                                <div key={weekIndex} className="flex flex-col gap-0.5">
                                    {Array.from({ length: 7 }).map((_, dayOfWeek) => {
                                        const dayIndex = weekIndex * 7 + dayOfWeek
                                        if (dayIndex >= heatmapDays.length) return <div key={dayOfWeek} className="w-3.5 h-3.5" />
                                        const day = heatmapDays[dayIndex]
                                        return (
                                            <div
                                                key={dayOfWeek}
                                                className={`w-3.5 h-3.5 rounded-sm cursor-pointer transition-all ${getColor(day.count)} hover:ring-1 hover:ring-purple-400`}
                                                onMouseEnter={() => setHoveredDay(day)}
                                                onMouseLeave={() => setHoveredDay(null)}
                                            />
                                        )
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>

                    {hoveredDay && (
                        <div className="mt-3 text-xs text-gray-600 bg-gray-50 rounded-lg px-4 py-2 inline-block">
                            📅 <strong>{hoveredDay.display}</strong> — {hoveredDay.count === 0 ? 'No problems solved' : `${hoveredDay.count} problem${hoveredDay.count > 1 ? 's' : ''} solved`}
                        </div>
                    )}

                    <div className="flex gap-8 mt-4">
                        <div className="text-center">
                            <p className="text-xl font-bold text-purple-700">{activeDays}</p>
                            <p className="text-xs text-gray-400">Active days</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl font-bold text-green-600">{maxStreak}</p>
                            <p className="text-xs text-gray-400">Max streak</p>
                        </div>
                        <div className="text-center">
                            <p className="text-xl font-bold text-gray-700">{totalSolvedThisYear}</p>
                            <p className="text-xs text-gray-400">Solved this year</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Dashboard