import { useState } from 'react'

const initialProjects = [
    { id: 1, title: 'PlacePrep Portal', author: 'Kumar Adarsh', college: 'CMRIT', tech: ['React', 'Node.js', 'MongoDB'], description: 'A full placement preparation portal with AI mock interviews, resume builder and job listings.', github: 'https://github.com', likes: 24, category: 'Web App' },
    { id: 2, title: 'Smart Attendance System', author: 'Priya Sharma', college: 'VIT Vellore', tech: ['Python', 'OpenCV', 'Flask'], description: 'Face recognition based attendance system for colleges using OpenCV and deep learning.', github: 'https://github.com', likes: 18, category: 'AI/ML' },
    { id: 3, title: 'Campus Food Delivery', author: 'Rahul Gupta', college: 'NIT Trichy', tech: ['React Native', 'Firebase', 'Node.js'], description: 'Mobile app for ordering food within campus with real-time order tracking.', github: 'https://github.com', likes: 31, category: 'Mobile App' },
    { id: 4, title: 'Study Group Finder', author: 'Sneha Patel', college: 'BITS Pilani', tech: ['React', 'Socket.io', 'MongoDB'], description: 'Platform for students to find and join study groups based on subjects and availability.', github: 'https://github.com', likes: 15, category: 'Web App' },
    { id: 5, title: 'Expense Tracker', author: 'Arjun Nair', college: 'PSG Tech', tech: ['Flutter', 'Firebase'], description: 'Mobile app to track daily expenses with charts and budget alerts for students.', github: 'https://github.com', likes: 22, category: 'Mobile App' },
    { id: 6, title: 'Crop Disease Detector', author: 'Divya Reddy', college: 'JNTU Hyderabad', tech: ['Python', 'TensorFlow', 'Flask'], description: 'ML model that detects crop diseases from leaf images with 94% accuracy.', github: 'https://github.com', likes: 41, category: 'AI/ML' },
]

const categories = ['All', 'Web App', 'Mobile App', 'AI/ML']

function Showcase() {
    const [projects, setProjects] = useState(initialProjects)
    const [filter, setFilter] = useState('All')
    const [search, setSearch] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [liked, setLiked] = useState([])
    const [form, setForm] = useState({ title: '', author: '', college: '', tech: '', description: '', github: '', category: 'Web App' })

    const filtered = projects.filter(p => {
        const matchCat = filter === 'All' || p.category === filter
        const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.author.toLowerCase().includes(search.toLowerCase()) ||
            p.tech.some(t => t.toLowerCase().includes(search.toLowerCase()))
        return matchCat && matchSearch
    })

    const handleLike = (id) => {
        if (liked.includes(id)) {
            setLiked(liked.filter(l => l !== id))
            setProjects(projects.map(p => p.id === id ? { ...p, likes: p.likes - 1 } : p))
        } else {
            setLiked([...liked, id])
            setProjects(projects.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p))
        }
    }

    const handleSubmit = () => {
        if (!form.title || !form.author || !form.description) return
        const newProject = {
            id: projects.length + 1,
            ...form,
            tech: form.tech.split(',').map(t => t.trim()),
            likes: 0,
        }
        setProjects([newProject, ...projects])
        setShowForm(false)
        setForm({ title: '', author: '', college: '', tech: '', description: '', github: '', category: 'Web App' })
    }

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Project Showcase</h2>
                        <p className="text-gray-500 mt-1">Discover and share student projects</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-purple-800"
                    >
                        + Add Project
                    </button>
                </div>

                {/* Add Project Form */}
                {showForm && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8 grid grid-cols-2 gap-4">
                        <h3 className="col-span-2 font-semibold text-gray-700 text-lg">Add your project</h3>
                        <input placeholder="Project title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        <input placeholder="Your name" value={form.author} onChange={e => setForm({ ...form, author: e.target.value })}
                            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        <input placeholder="College name" value={form.college} onChange={e => setForm({ ...form, college: e.target.value })}
                            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        <input placeholder="Tech stack (comma separated)" value={form.tech} onChange={e => setForm({ ...form, tech: e.target.value })}
                            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        <input placeholder="GitHub link" value={form.github} onChange={e => setForm({ ...form, github: e.target.value })}
                            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400">
                            <option>Web App</option>
                            <option>Mobile App</option>
                            <option>AI/ML</option>
                        </select>
                        <textarea placeholder="Project description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3}
                            className="col-span-2 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-400" />
                        <div className="col-span-2 flex gap-3">
                            <button onClick={handleSubmit} className="bg-purple-700 text-white px-6 py-2.5 rounded-xl text-sm hover:bg-purple-800">Submit Project</button>
                            <button onClick={() => setShowForm(false)} className="border border-gray-200 text-gray-500 px-6 py-2.5 rounded-xl text-sm hover:bg-gray-50">Cancel</button>
                        </div>
                    </div>
                )}

                {/* Search & Filter */}
                <div className="flex gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Search projects, authors or tech..."
                        onChange={e => setSearch(e.target.value)}
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-400"
                    />
                    <div className="flex gap-2">
                        {categories.map(cat => (
                            <button key={cat} onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === cat ? 'bg-purple-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'}`}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Project Grid */}
                <div className="grid grid-cols-3 gap-5">
                    {filtered.map(project => (
                        <div key={project.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:border-purple-200 transition-all flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-gray-800">{project.title}</h3>
                                    <span className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full">{project.category}</span>
                                </div>
                                <p className="text-xs text-gray-400 mb-3">{project.author} • {project.college}</p>
                                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map(t => (
                                        <span key={t} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{t}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                                <a href={project.github} target="_blank" rel="noreferrer"
                                    className="text-xs text-purple-600 hover:underline">View on GitHub →</a>
                                <button onClick={() => handleLike(project.id)}
                                    className={`text-sm flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${liked.includes(project.id) ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-500'}`}>
                                    {liked.includes(project.id) ? '❤️' : '🤍'} {project.likes}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Showcase