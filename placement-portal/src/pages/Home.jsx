import { Link } from 'react-router-dom'

const features = [
    { title: 'Resume Builder', desc: 'Create a professional resume with AI job recommendations', icon: '📄', path: '/resume' },
    { title: 'Mock Interviews', desc: 'AI-powered interview practice with instant feedback', icon: '🎤', path: '/interview' },
    { title: 'DSA Practice', desc: 'Solve curated coding problems by topic and difficulty', icon: '💻', path: '/dsa' },
    { title: 'Aptitude Tests', desc: 'Practice quants, reasoning and verbal with timer', icon: '🧠', path: '/aptitude' },
    { title: 'Job Listings', desc: 'Browse internships and fresher job openings', icon: '💼', path: '/jobs' },
    { title: 'Project Showcase', desc: 'Share your projects and get noticed by recruiters', icon: '🚀', path: '/showcase' },
]

const stats = [
    { value: '10,000+', label: 'Students Prepared' },
    { value: '500+', label: 'Companies Hiring' },
    { value: '95%', label: 'Placement Rate' },
    { value: '100%', label: 'Free Forever' },
]

const testimonials = [
    { name: 'Harsh Kumar', college: 'CMRIT', company: 'Got placed at Wells Fargo', avatar: 'HK', text: 'PlacePrep helped me practice mock interviews daily. The AI feedback was incredibly helpful and I cracked my interview in the first attempt!' },
    { name: 'Kumar Adarsh', college: 'CMRIT', company: 'Got placed at Microsoft', avatar: 'KA', text: 'The DSA practice section is amazing. The hints and solutions helped me understand each problem deeply. Highly recommend to every student!' },
    { name: 'P Roshini', college: 'CMRIT', company: 'Got placed at Google', avatar: 'PR', text: 'Built my resume using PlacePrep and got job recommendations instantly. The aptitude timer feature really helped me prepare for actual tests.' },
]

function Home() {
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero */}
            <section className="text-center py-24 px-4">
                <h1 className="text-5xl font-bold text-gray-900 mt-6 mb-4">
                    Your complete placement <br /> preparation portal
                </h1>
                <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
                    Resume builder, mock interviews, DSA practice, aptitude tests, job listings
                    and project showcase — all in one place, powered by AI.
                </p>
                <div className="flex justify-center gap-4">
                    {user ? (
                        <Link to="/dashboard" className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800">
                            Go to Dashboard →
                        </Link>
                    ) : (
                        <Link to="/login" className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800">
                            Get Started
                        </Link>
                    )}
                    <Link to="/dsa" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-100">
                        Try DSA Practice
                    </Link>
                </div>
            </section>

            {/* Stats */}
            <section className="max-w-4xl mx-auto px-4 mb-20">
                <div className="bg-purple-700 rounded-2xl grid grid-cols-4 divide-x divide-purple-600">
                    {stats.map(stat => (
                        <div key={stat.label} className="text-center py-8">
                            <p className="text-3xl font-bold text-white">{stat.value}</p>
                            <p className="text-purple-200 text-sm mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="max-w-5xl mx-auto px-4 mb-20">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">Everything you need</h2>
                <p className="text-gray-500 text-center mb-10">All placement preparation tools in one platform</p>
                <div className="grid grid-cols-3 gap-6">
                    {features.map(feature => (
                        <Link to={feature.path} key={feature.title}
                            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
                            <div className="text-3xl mb-3">{feature.icon}</div>
                            <h3 className="font-semibold text-gray-800 mb-1">{feature.title}</h3>
                            <p className="text-gray-500 text-sm">{feature.desc}</p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Testimonials */}
            <section className="max-w-5xl mx-auto px-4 mb-24">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-3">Student success stories</h2>
                <p className="text-gray-500 text-center mb-10">Real students, real placements</p>
                <div className="grid grid-cols-3 gap-6">
                    {testimonials.map(t => (
                        <div key={t.name} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                            <p className="text-gray-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-sm font-bold">
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                                    <p className="text-gray-400 text-xs">{t.college} • {t.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-purple-700 py-16 text-center px-4 mb-0">
                <h2 className="text-3xl font-bold text-white mb-3">Ready to crack your placement?</h2>
                <p className="text-purple-200 mb-8">Join thousands of students preparing smarter with PlacePrep</p>
                <Link to="/login"
                    className="bg-white text-purple-700 px-8 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-all">
                    Start Preparing Free →
                </Link>
            </section>

        </div>
    )
}

export default Home