import { useState } from 'react'
import { trackResume } from '../utils/tracker'

function Resume() {
    const [form, setForm] = useState({
        name: '', email: '', phone: '', linkedin: '', github: '',
        education: [{ college: '', degree: '', year: '', cgpa: '' }],
        skills: '',
        experience: [{ company: '', role: '', duration: '', description: '' }],
        projects: [{ title: '', tech: '', description: '' }],
        certifications: [{ name: '', issuer: '', year: '' }],
        achievements: ''
    })

    const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const updateList = (section, index, field, value) => {
        const updated = [...form[section]]
        updated[index][field] = value
        setForm({ ...form, [section]: updated })
    }

    const addItem = (section, template) => {
        setForm({ ...form, [section]: [...form[section], { ...template }] })
    }

    const removeItem = (section, index) => {
        setForm({ ...form, [section]: form[section].filter((_, i) => i !== index) })
    }

    const getRecommendedJobs = () => {
        const skillsLower = form.skills.toLowerCase()
        const projectsLower = form.projects.map(p => p.tech.toLowerCase()).join(' ')
        const combined = skillsLower + ' ' + projectsLower

        const jobMatches = [
            { title: 'Frontend Developer Intern', company: 'Zoho', match: ['react', 'css', 'javascript', 'html', 'tailwind'] },
            { title: 'Backend Developer Intern', company: 'Infosys', match: ['node', 'express', 'mongodb', 'sql', 'api'] },
            { title: 'Full Stack Developer', company: 'TCS', match: ['react', 'node', 'mongodb', 'express', 'mern'] },
            { title: 'Data Analyst', company: 'Wipro', match: ['python', 'sql', 'excel', 'pandas', 'tableau'] },
            { title: 'ML Engineer Intern', company: 'Flipkart', match: ['python', 'tensorflow', 'ml', 'machine learning', 'keras'] },
            { title: 'Android Developer', company: 'Swiggy', match: ['kotlin', 'android', 'java', 'firebase'] },
            { title: 'DevOps Engineer', company: 'HCL', match: ['docker', 'aws', 'linux', 'git', 'ci/cd'] },
            { title: 'UI/UX Designer', company: 'Razorpay', match: ['figma', 'design', 'ui', 'ux', 'adobe'] },
        ]

        return jobMatches
            .map(job => ({
                ...job,
                score: job.match.filter(k => combined.includes(k)).length
            }))
            .filter(job => job.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 4)
    }

    const recommendedJobs = form.skills ? getRecommendedJobs() : []

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 gap-8">

                {/* LEFT - Form */}
                <div className="space-y-5">
                    <h2 className="text-2xl font-bold text-gray-800">Resume Builder</h2>

                    {/* Personal Info */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-3">
                        <h3 className="font-semibold text-gray-700">Personal Info</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <input name="name" placeholder="Full Name" onChange={update}
                                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                            <input name="email" placeholder="Email" onChange={update}
                                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                            <input name="phone" placeholder="Phone Number" onChange={update}
                                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                            <input name="linkedin" placeholder="LinkedIn URL" onChange={update}
                                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                            <input name="github" placeholder="GitHub URL" onChange={update}
                                className="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                        </div>
                    </div>

                    {/* Education */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold text-gray-700">Education</h3>
                            <button onClick={() => addItem('education', { college: '', degree: '', year: '', cgpa: '' })}
                                className="text-xs text-purple-600 border border-purple-200 px-3 py-1 rounded-lg hover:bg-purple-50">
                                + Add
                            </button>
                        </div>
                        {form.education.map((edu, i) => (
                            <div key={i} className="space-y-2 border border-gray-100 rounded-xl p-3">
                                <div className="grid grid-cols-2 gap-2">
                                    <input placeholder="College Name" value={edu.college} onChange={e => updateList('education', i, 'college', e.target.value)}
                                        className="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                    <input placeholder="Degree & Branch (e.g. B.E CSE)" value={edu.degree} onChange={e => updateList('education', i, 'degree', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                    <input placeholder="Graduation Year" value={edu.year} onChange={e => updateList('education', i, 'year', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                    <input placeholder="CGPA (e.g. 8.5)" value={edu.cgpa} onChange={e => updateList('education', i, 'cgpa', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                </div>
                                {form.education.length > 1 && (
                                    <button onClick={() => removeItem('education', i)} className="text-xs text-red-400 hover:text-red-600">Remove</button>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Skills */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-3">
                        <h3 className="font-semibold text-gray-700">Skills</h3>
                        <textarea name="skills" placeholder="e.g. React, Node.js, MongoDB, Python, SQL" onChange={update} rows={2}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                    </div>

                    {/* Experience */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold text-gray-700">Experience</h3>
                            <button onClick={() => addItem('experience', { company: '', role: '', duration: '', description: '' })}
                                className="text-xs text-purple-600 border border-purple-200 px-3 py-1 rounded-lg hover:bg-purple-50">
                                + Add
                            </button>
                        </div>
                        {form.experience.map((exp, i) => (
                            <div key={i} className="space-y-2 border border-gray-100 rounded-xl p-3">
                                <div className="grid grid-cols-2 gap-2">
                                    <input placeholder="Company name" value={exp.company} onChange={e => updateList('experience', i, 'company', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                    <input placeholder="Role/Position" value={exp.role} onChange={e => updateList('experience', i, 'role', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                    <input placeholder="Duration (e.g. June 2024 - Aug 2024)" value={exp.duration} onChange={e => updateList('experience', i, 'duration', e.target.value)}
                                        className="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                </div>
                                <textarea placeholder="What did you do? (key responsibilities)" value={exp.description} onChange={e => updateList('experience', i, 'description', e.target.value)} rows={2}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                {form.experience.length > 1 && (
                                    <button onClick={() => removeItem('experience', i)} className="text-xs text-red-400 hover:text-red-600">Remove</button>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Projects */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold text-gray-700">Projects</h3>
                            <button onClick={() => addItem('projects', { title: '', tech: '', description: '' })}
                                className="text-xs text-purple-600 border border-purple-200 px-3 py-1 rounded-lg hover:bg-purple-50">
                                + Add
                            </button>
                        </div>
                        {form.projects.map((proj, i) => (
                            <div key={i} className="space-y-2 border border-gray-100 rounded-xl p-3">
                                <div className="grid grid-cols-2 gap-2">
                                    <input placeholder="Project title" value={proj.title} onChange={e => updateList('projects', i, 'title', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                    <input placeholder="Tech used (e.g. React, Node)" value={proj.tech} onChange={e => updateList('projects', i, 'tech', e.target.value)}
                                        className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                </div>
                                <textarea placeholder="Describe the project and your contribution" value={proj.description} onChange={e => updateList('projects', i, 'description', e.target.value)} rows={2}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                {form.projects.length > 1 && (
                                    <button onClick={() => removeItem('projects', i)} className="text-xs text-red-400 hover:text-red-600">Remove</button>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Certifications */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="font-semibold text-gray-700">Certifications</h3>
                            <button onClick={() => addItem('certifications', { name: '', issuer: '', year: '' })}
                                className="text-xs text-purple-600 border border-purple-200 px-3 py-1 rounded-lg hover:bg-purple-50">
                                + Add
                            </button>
                        </div>
                        {form.certifications.map((cert, i) => (
                            <div key={i} className="grid grid-cols-3 gap-2">
                                <input placeholder="Certificate name" value={cert.name} onChange={e => updateList('certifications', i, 'name', e.target.value)}
                                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                <input placeholder="Issuer (e.g. Coursera)" value={cert.issuer} onChange={e => updateList('certifications', i, 'issuer', e.target.value)}
                                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                <input placeholder="Year" value={cert.year} onChange={e => updateList('certifications', i, 'year', e.target.value)}
                                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                                {form.certifications.length > 1 && (
                                    <button onClick={() => removeItem('certifications', i)} className="text-xs text-red-400 col-span-3">Remove</button>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Achievements */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-3">
                        <h3 className="font-semibold text-gray-700">Achievements</h3>
                        <textarea name="achievements" placeholder="Hackathons won, awards, rankings..." onChange={update} rows={3}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400" />
                    </div>

                    <button onClick={() => { trackResume(); window.print() }}
                        className="w-full bg-purple-700 text-white py-3 rounded-xl font-medium hover:bg-purple-800">
                        Download / Print Resume
                    </button>
                </div>

                {/* RIGHT - Preview + Job Recommendations */}
                <div className="space-y-6">

                    {/* Job Recommendations */}
                    {recommendedJobs.length > 0 && (
                        <div className="bg-white rounded-2xl border border-purple-100 p-6">
                            <h3 className="font-semibold text-gray-700 mb-4">🎯 Recommended Jobs for You</h3>
                            <div className="space-y-3">
                                {recommendedJobs.map((job, i) => (
                                    <div key={i} className="flex justify-between items-center border border-gray-100 rounded-xl px-4 py-3">
                                        <div>
                                            <p className="font-medium text-gray-800 text-sm">{job.title}</p>
                                            <p className="text-xs text-gray-400">{job.company}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">
                                                {job.score} skill match
                                            </span>
                                            <button className="text-xs bg-purple-700 text-white px-3 py-1.5 rounded-lg hover:bg-purple-800">
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Live Preview */}
                    <div className="sticky top-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Live Preview</h2>
                        <div id="resume-preview" className="bg-white border border-gray-200 rounded-2xl p-8 space-y-5 text-sm">

                            <div className="text-center border-b border-gray-100 pb-4">
                                <h1 className="text-2xl font-bold text-gray-900">{form.name || 'Your Name'}</h1>
                                <p className="text-gray-500 mt-1 text-xs">
                                    {form.email || 'email@example.com'}
                                    {form.phone ? ` • ${form.phone}` : ''}
                                    {form.linkedin ? ` • LinkedIn` : ''}
                                    {form.github ? ` • GitHub` : ''}
                                </p>
                            </div>

                            {form.education.some(e => e.college) && (
                                <div>
                                    <h3 className="font-semibold text-purple-700 uppercase text-xs tracking-widest mb-2">Education</h3>
                                    {form.education.filter(e => e.college).map((edu, i) => (
                                        <div key={i} className="mb-2">
                                            <p className="font-medium text-gray-800">{edu.college}</p>
                                            <p className="text-gray-500">{edu.degree}{edu.year ? ` • ${edu.year}` : ''}{edu.cgpa ? ` • CGPA: ${edu.cgpa}` : ''}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {form.skills && (
                                <div>
                                    <h3 className="font-semibold text-purple-700 uppercase text-xs tracking-widest mb-2">Skills</h3>
                                    <div className="flex flex-wrap gap-1.5">
                                        {form.skills.split(',').map((s, i) => (
                                            <span key={i} className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full text-xs">{s.trim()}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {form.experience.some(e => e.company) && (
                                <div>
                                    <h3 className="font-semibold text-purple-700 uppercase text-xs tracking-widest mb-2">Experience</h3>
                                    {form.experience.filter(e => e.company).map((exp, i) => (
                                        <div key={i} className="mb-3">
                                            <div className="flex justify-between">
                                                <p className="font-medium text-gray-800">{exp.role} — {exp.company}</p>
                                                <p className="text-gray-400 text-xs">{exp.duration}</p>
                                            </div>
                                            <p className="text-gray-600 text-xs mt-1">{exp.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {form.projects.some(p => p.title) && (
                                <div>
                                    <h3 className="font-semibold text-purple-700 uppercase text-xs tracking-widest mb-2">Projects</h3>
                                    {form.projects.filter(p => p.title).map((proj, i) => (
                                        <div key={i} className="mb-3">
                                            <p className="font-medium text-gray-800">{proj.title} {proj.tech && <span className="text-purple-600 font-normal">• {proj.tech}</span>}</p>
                                            <p className="text-gray-600 text-xs mt-1">{proj.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {form.certifications.some(c => c.name) && (
                                <div>
                                    <h3 className="font-semibold text-purple-700 uppercase text-xs tracking-widest mb-2">Certifications</h3>
                                    {form.certifications.filter(c => c.name).map((cert, i) => (
                                        <p key={i} className="text-gray-700">{cert.name}{cert.issuer ? ` — ${cert.issuer}` : ''}{cert.year ? ` (${cert.year})` : ''}</p>
                                    ))}
                                </div>
                            )}

                            {form.achievements && (
                                <div>
                                    <h3 className="font-semibold text-purple-700 uppercase text-xs tracking-widest mb-2">Achievements</h3>
                                    <p className="text-gray-600 whitespace-pre-line">{form.achievements}</p>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Resume