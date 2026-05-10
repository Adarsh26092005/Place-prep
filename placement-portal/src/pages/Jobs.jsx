import { useState } from 'react'
import { trackJobApplied } from '../utils/tracker'

const jobsData = [
    { id: 1, title: 'Frontend Developer Intern', company: 'Zoho', location: 'Chennai', type: 'Internship', stipend: '₹15,000/month', skills: ['React', 'CSS', 'JavaScript'], deadline: 'May 15, 2026' },
    { id: 2, title: 'Backend Developer Intern', company: 'Infosys', location: 'Bengaluru', type: 'Internship', stipend: '₹12,000/month', skills: ['Node.js', 'MongoDB', 'Express'], deadline: 'May 20, 2026' },
    { id: 3, title: 'Full Stack Developer', company: 'TCS', location: 'Pune', type: 'Full Time', stipend: '₹4.5 LPA', skills: ['React', 'Node.js', 'SQL'], deadline: 'May 30, 2026' },
    { id: 4, title: 'Data Analyst', company: 'Wipro', location: 'Hyderabad', type: 'Full Time', stipend: '₹5 LPA', skills: ['Python', 'Excel', 'SQL'], deadline: 'June 1, 2026' },
    { id: 5, title: 'ML Engineer Intern', company: 'Flipkart', location: 'Bengaluru', type: 'Internship', stipend: '₹20,000/month', skills: ['Python', 'TensorFlow', 'ML'], deadline: 'May 25, 2026' },
    { id: 6, title: 'Android Developer Intern', company: 'Swiggy', location: 'Bengaluru', type: 'Internship', stipend: '₹18,000/month', skills: ['Kotlin', 'Android', 'Firebase'], deadline: 'June 5, 2026' },
    { id: 7, title: 'DevOps Engineer', company: 'HCL', location: 'Noida', type: 'Full Time', stipend: '₹6 LPA', skills: ['Docker', 'AWS', 'Linux'], deadline: 'June 10, 2026' },
    { id: 8, title: 'UI/UX Designer Intern', company: 'Razorpay', location: 'Bengaluru', type: 'Internship', stipend: '₹10,000/month', skills: ['Figma', 'Adobe XD', 'Prototyping'], deadline: 'May 18, 2026' },
]

function Jobs() {
    const [applyingTo, setApplyingTo] = useState(null)
    const [appForm, setAppForm] = useState({ name: '', email: '', phone: '', college: '', message: '' })
    const [applied, setApplied] = useState([])
    const [submitted, setSubmitted] = useState(false)
    const [filter, setFilter] = useState('All')
    const [search, setSearch] = useState('')

    const filtered = jobsData.filter(job => {
        const matchType = filter === 'All' || job.type === filter
        const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.company.toLowerCase().includes(search.toLowerCase()) ||
            job.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
        return matchType && matchSearch
    })

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Jobs & Internships</h2>
                    <p className="text-gray-500 mt-1">Find the right opportunity for you</p>
                </div>

                {/* Search & Filter */}
                <div className="flex gap-4 mb-8">
                    <input
                        type="text"
                        placeholder="Search by role, company or skill..."
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400"
                    />
                    <div className="flex gap-2">
                        {['All', 'Internship', 'Full Time'].map(type => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === type ? 'bg-purple-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'}`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="flex gap-4 mb-6">
                    {[
                        { label: 'Total listings', value: jobsData.length },
                        { label: 'Internships', value: jobsData.filter(j => j.type === 'Internship').length },
                        { label: 'Full time', value: jobsData.filter(j => j.type === 'Full Time').length },
                    ].map(stat => (
                        <div key={stat.label} className="bg-white rounded-xl border border-gray-100 px-5 py-3">
                            <p className="text-2xl font-bold text-purple-700">{stat.value}</p>
                            <p className="text-xs text-gray-500">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Job Cards */}
                <div className="grid grid-cols-2 gap-4">
                    {filtered.length === 0 ? (
                        <p className="text-gray-400 col-span-2 text-center py-16">No jobs found matching your search.</p>
                    ) : filtered.map(job => (
                        <div key={job.id} className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-purple-200 transition-all">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="font-semibold text-gray-800">{job.title}</h3>
                                    <p className="text-gray-500 text-sm">{job.company} • {job.location}</p>
                                </div>
                                <span className={`text-xs px-3 py-1 rounded-full font-medium ${job.type === 'Internship' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                                    {job.type}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {job.skills.map(skill => (
                                    <span key={skill} className="bg-purple-50 text-purple-700 text-xs px-3 py-1 rounded-full">{skill}</span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">{job.stipend}</p>
                                    <p className="text-xs text-gray-400">Deadline: {job.deadline}</p>
                                </div>
                                <button
                                    onClick={() => { setApplyingTo(job); setSubmitted(false) }}
                                    className={`text-sm px-4 py-2 rounded-lg transition-all ${applied.includes(job.id) ? 'bg-green-100 text-green-600' : 'bg-purple-700 text-white hover:bg-purple-800'}`}
                                >
                                    {applied.includes(job.id) ? '✓ Applied' : 'Apply Now'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                {applyingTo && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 px-4">
                        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
                            {submitted ? (
                                <div className="text-center py-6">
                                    <p className="text-5xl mb-4">🎉</p>
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">Application Submitted!</h3>
                                    <p className="text-gray-500 text-sm mb-6">Your application for <strong>{applyingTo.title}</strong> at <strong>{applyingTo.company}</strong> has been sent.</p>
                                    <button onClick={() => setApplyingTo(null)}
                                        className="bg-purple-700 text-white px-6 py-2.5 rounded-xl hover:bg-purple-800 text-sm">
                                        Close
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h3 className="font-bold text-gray-800 text-lg">{applyingTo.title}</h3>
                                            <p className="text-gray-500 text-sm">{applyingTo.company} • {applyingTo.location}</p>
                                        </div>
                                        <button onClick={() => setApplyingTo(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <label className="text-xs text-gray-500 mb-1 block">Full Name</label>
                                            <input placeholder="Kumar Adarsh" value={appForm.name}
                                                onChange={e => setAppForm({ ...appForm, name: e.target.value })}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 mb-1 block">Email</label>
                                            <input placeholder="you@college.edu" value={appForm.email}
                                                onChange={e => setAppForm({ ...appForm, email: e.target.value })}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 mb-1 block">Phone</label>
                                            <input placeholder="9876543210" value={appForm.phone}
                                                onChange={e => setAppForm({ ...appForm, phone: e.target.value })}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 mb-1 block">College</label>
                                            <input placeholder="CMRIT Bengaluru" value={appForm.college}
                                                onChange={e => setAppForm({ ...appForm, college: e.target.value })}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500 mb-1 block">Why should we hire you?</label>
                                            <textarea placeholder="Brief cover note..." value={appForm.message} rows={3}
                                                onChange={e => setAppForm({ ...appForm, message: e.target.value })}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                                        </div>
                                    </div>

                                    <div className="flex gap-3 mt-5">
                                        <button
                                            onClick={() => {
                                                if (!appForm.name || !appForm.email) return
                                                setApplied([...applied, applyingTo.id])
                                                trackJobApplied(applyingTo.id, applyingTo.title, applyingTo.company)
                                                setSubmitted(true)
                                            }}
                                            disabled={!appForm.name || !appForm.email}
                                            className="flex-1 bg-purple-700 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-purple-800 disabled:opacity-40">
                                            Submit Application
                                        </button>
                                        <button onClick={() => setApplyingTo(null)}
                                            className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm hover:bg-gray-50">
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Jobs