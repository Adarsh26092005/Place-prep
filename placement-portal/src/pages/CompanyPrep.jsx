import { useState } from 'react'

const companies = [
    { name: 'TCS', logo: '🔵', type: 'Service', package: '3.5-4.5 LPA', difficulty: 'Easy', rounds: ['Online Test', 'Technical Interview', 'HR Interview'] },
    { name: 'Infosys', logo: '🟢', type: 'Service', package: '3.6-5 LPA', difficulty: 'Easy', rounds: ['Online Test', 'Technical Interview', 'HR Interview'] },
    { name: 'Wipro', logo: '🟡', type: 'Service', package: '3.5-4.5 LPA', difficulty: 'Easy', rounds: ['Online Test', 'Technical Interview', 'HR Interview'] },
    { name: 'Accenture', logo: '🟣', type: 'Service', package: '4-6 LPA', difficulty: 'Easy-Medium', rounds: ['Cognitive Test', 'Technical Interview', 'HR Interview'] },
    { name: 'Cognizant', logo: '🔷', type: 'Service', package: '4-5.5 LPA', difficulty: 'Easy', rounds: ['GENCO Test', 'Technical Interview', 'HR Interview'] },
    { name: 'Capgemini', logo: '🔶', type: 'Service', package: '3.8-5 LPA', difficulty: 'Easy', rounds: ['Online Test', 'Technical + HR Interview'] },
    { name: 'Amazon', logo: '🟠', type: 'Product', package: '20-45 LPA', difficulty: 'Hard', rounds: ['OA Round', 'Technical Round 1', 'Technical Round 2', 'Bar Raiser', 'HR'] },
    { name: 'Microsoft', logo: '🔵', type: 'Product', package: '25-50 LPA', difficulty: 'Hard', rounds: ['OA Round', 'Technical Round 1', 'Technical Round 2', 'Technical Round 3', 'HR'] },
    { name: 'Google', logo: '🔴', type: 'Product', package: '30-60 LPA', difficulty: 'Very Hard', rounds: ['OA Round', 'Phone Screen', 'Onsite Round 1-4', 'HC Review'] },
    { name: 'Flipkart', logo: '🟡', type: 'Product', package: '18-40 LPA', difficulty: 'Hard', rounds: ['OA Round', 'Technical Round 1', 'Technical Round 2', 'HR'] },
    { name: 'Zoho', logo: '🟢', type: 'Product', package: '5-12 LPA', difficulty: 'Medium', rounds: ['Written Test', 'Programming Round', 'Technical Interview', 'HR'] },
    { name: 'Deloitte', logo: '🟢', type: 'Consulting', package: '6-10 LPA', difficulty: 'Medium', rounds: ['Aptitude Test', 'Group Discussion', 'Technical Interview', 'HR'] },
]

const companyData = {
    TCS: {
        pattern: 'TCS focuses heavily on aptitude, reasoning and verbal ability. The coding section has 1-2 easy problems. TCS NQT is the main exam for freshers.',
        aptitude: ['Time & Distance', 'Percentages', 'Profit & Loss', 'Number Series', 'Blood Relations', 'Coding-Decoding'],
        coding: ['Array manipulation', 'String operations', 'Basic sorting', 'Simple pattern programs', 'Number problems'],
        technical: ['OOPs concepts', 'DBMS basics', 'OS concepts', 'Networking basics', 'Basic DSA', 'C/C++/Java basics'],
        hr: ['Tell me about yourself', 'Why TCS?', 'Where do you see yourself in 5 years?', 'Are you ready to relocate?', 'Strengths and weaknesses'],
        tips: ['Focus on aptitude — it has highest weightage', 'Practice TCS NQT previous papers', 'Coding section is easy — practice basic programs', 'Be clear about OOPs concepts'],
    },
    Infosys: {
        pattern: 'Infosys InfyTQ certification helps a lot. Their exam has aptitude, reasoning, verbal and puzzle sections. Technical interview focuses on fundamentals.',
        aptitude: ['Logical reasoning', 'Mathematical ability', 'Verbal ability', 'Puzzles', 'Data interpretation'],
        coding: ['Array problems', 'String manipulation', 'Pattern printing', 'Basic recursion', 'Simple linked list'],
        technical: ['Java fundamentals', 'Python basics', 'DBMS and SQL', 'Data structures', 'OOP concepts', 'OS basics'],
        hr: ['Tell me about yourself', 'Why Infosys?', 'Team player or individual?', 'Biggest achievement', 'Handling pressure'],
        tips: ['Get InfyTQ certified before applying', 'Focus on verbal ability — Infosys gives it high weight', 'SQL queries are commonly asked', 'Be ready for puzzle questions'],
    },
    Wipro: {
        pattern: 'Wipro NLTH (National Level Talent Hunt) is the main exam. It has online written test followed by technical and HR rounds.',
        aptitude: ['Quantitative aptitude', 'Logical reasoning', 'Verbal English', 'Essay writing'],
        coding: ['Basic array problems', 'String questions', 'Simple algorithms', 'Pattern programs'],
        technical: ['C/C++/Java basics', 'OOP concepts', 'DBMS', 'Networking', 'Basic DSA'],
        hr: ['Introduction', 'Why Wipro?', 'Relocation flexibility', 'Career goals', 'Teamwork experience'],
        tips: ['Essay writing section is unique to Wipro — practice it', 'Verbal section is important', 'Technical interview is basic — focus on OOPs', 'Know your resume projects well'],
    },
    Accenture: {
        pattern: 'Accenture has a cognitive and technical assessment. They focus on communication skills and cultural fit heavily.',
        aptitude: ['Cognitive ability', 'Abstract reasoning', 'Attention to detail', 'Numerical reasoning'],
        coding: ['Pseudocode questions', 'Basic debugging', 'Algorithm understanding'],
        technical: ['OOP concepts', 'Basic DSA', 'DBMS basics', 'Any one programming language'],
        hr: ['Why Accenture?', 'Leadership experience', 'Innovation examples', 'Global mindset', 'Adaptability'],
        tips: ['Communication skills matter a lot', 'Research Accenture values before HR round', 'Cognitive test has time pressure — practice speed', 'Show enthusiasm for technology consulting'],
    },
    Cognizant: {
        pattern: 'Cognizant GENCO (GenC Elevate/Next) exam tests aptitude and coding. Strong focus on fundamentals in technical round.',
        aptitude: ['Quantitative', 'Reasoning', 'Verbal', 'Data sufficiency'],
        coding: ['Array and string problems', 'Basic searching sorting', 'Simple recursion'],
        technical: ['Core Java', 'Python', 'SQL', 'OOP', 'OS concepts', 'Basic networking'],
        hr: ['About yourself', 'Why Cognizant?', 'Handling failure', 'Team conflict resolution', 'Future goals'],
        tips: ['GENCO Next requires higher coding ability', 'SQL is frequently tested', 'Practice Java OOP thoroughly', 'Be specific about project experience'],
    },
    Capgemini: {
        pattern: 'Capgemini has a pseudo code test which is unique. They test understanding of algorithms without actual coding.',
        aptitude: ['Pseudocode analysis', 'Logical reasoning', 'Behavioral assessment', 'Game-based assessments'],
        coding: ['Pseudocode understanding', 'Algorithm tracing', 'Output prediction'],
        technical: ['Any language basics', 'OOP', 'DBMS', 'Basic algorithms'],
        hr: ['Introduction', 'Why Capgemini?', 'Agile methodology awareness', 'Client handling', 'Adaptability'],
        tips: ['Pseudocode section is unique — practice algorithm tracing', 'Game-based assessment tests cognitive ability', 'Research Capgemini\'s services before HR', 'Show interest in learning new technologies'],
    },
    Amazon: {
        pattern: 'Amazon is known for its 14 Leadership Principles. Every interview round tests both DSA and Leadership Principles through behavioral questions.',
        aptitude: ['Complex problem solving', 'System design thinking', 'Data analysis'],
        coding: ['Arrays and Strings', 'Trees and Graphs', 'Dynamic Programming', 'System Design', 'Two pointers', 'Sliding window', 'Backtracking'],
        technical: ['Advanced DSA', 'System Design (LLD/HLD)', 'OOP Design patterns', 'Database design', 'Distributed systems'],
        hr: ['Customer obsession examples', 'Ownership and accountability', 'Invent and simplify', 'Dive deep examples', 'Deliver results stories'],
        tips: ['Master all 14 Leadership Principles with STAR examples', 'LeetCode Medium-Hard is minimum', 'System design is important for SDE2+', 'Bar raiser round is the toughest — be ready', 'Practice behavioral questions with specific examples'],
    },
    Microsoft: {
        pattern: 'Microsoft focuses on problem-solving ability and coding skills. They value clean code and good communication while coding.',
        aptitude: ['Advanced problem solving', 'Algorithm optimization', 'System design'],
        coding: ['Trees and Graphs', 'Dynamic Programming', 'Arrays and Strings', 'Recursion', 'Design patterns'],
        technical: ['Advanced DSA', 'System Design', 'OOP Design', 'OS concepts', 'Networking', 'Database design'],
        hr: ['Growth mindset examples', 'Collaboration stories', 'Impact you created', 'Learning from failure', 'Why Microsoft?'],
        tips: ['Think out loud while coding — they evaluate your approach', 'Clean and readable code matters', 'Practice explaining your thought process', 'Know Microsoft products you\'ve used', 'Growth mindset is core to Microsoft culture'],
    },
    Google: {
        pattern: 'Google has one of the toughest interview processes. Focus is entirely on algorithmic thinking, problem solving and system design.',
        aptitude: ['Algorithmic thinking', 'Mathematical reasoning', 'System scalability'],
        coding: ['Advanced DP', 'Graph algorithms', 'Segment trees', 'Advanced backtracking', 'Bit manipulation', 'Math problems'],
        technical: ['Advanced algorithms', 'Large scale system design', 'Distributed systems', 'Machine learning basics', 'Database internals'],
        hr: ['Googleyness assessment', 'Leadership potential', 'Role-related knowledge', 'Cognitive ability', 'Why Google?'],
        tips: ['LeetCode Hard is minimum — solve at least 200+ problems', 'System design for senior roles is critical', 'Practice with a timer — Google interviews are time-pressured', 'Mock interviews are essential — find a practice partner', 'Understand Google\'s products and technologies deeply'],
    },
    Flipkart: {
        pattern: 'Flipkart focuses on DSA and system design. They value practical problem-solving and building scalable systems.',
        aptitude: ['Data structures mastery', 'Algorithm complexity', 'System thinking'],
        coding: ['Advanced DSA', 'Trees and Graphs', 'DP problems', 'Design problems', 'Concurrency basics'],
        technical: ['Advanced DSA', 'System Design', 'Database design', 'API design', 'Microservices basics'],
        hr: ['Product thinking', 'Impact at scale', 'Ownership examples', 'Customer focus', 'Why Flipkart?'],
        tips: ['Focus on scalability in system design', 'E-commerce domain knowledge helps', 'Practice LeetCode Medium-Hard', 'Know about Flipkart\'s tech stack', 'Show product thinking in answers'],
    },
    Zoho: {
        pattern: 'Zoho has a unique written programming test on paper first. They hire for attitude and learning ability, not just current knowledge.',
        aptitude: ['Logical reasoning', 'Pattern recognition', 'Mathematical ability', 'Programming logic'],
        coding: ['Flowchart writing', 'Algorithm on paper', 'Data structure implementation', 'Problem solving from scratch'],
        technical: ['Core programming', 'Data structures', 'Algorithms', 'DBMS', 'Any language deep knowledge'],
        hr: ['Why Zoho?', 'Long-term commitment', 'Learning attitude', 'Problem-solving approach', 'Innovation examples'],
        tips: ['Zoho hiring process is unique — written code on paper first', 'They value long-term employees — show commitment', 'No engineering degree required — they hire based on skill', 'Show genuine interest in building products', 'Be ready for multiple rounds over multiple days'],
    },
    Deloitte: {
        pattern: 'Deloitte focuses on consulting aptitude, communication and problem-solving. Group discussion round tests leadership and communication.',
        aptitude: ['Numerical reasoning', 'Verbal reasoning', 'Logical reasoning', 'Case study analysis'],
        coding: ['Basic programming', 'SQL queries', 'Data analysis', 'Excel/spreadsheet logic'],
        technical: ['DBMS and SQL', 'Basic programming', 'Data analytics basics', 'Consulting domain knowledge'],
        hr: ['Why consulting?', 'Client handling', 'Teamwork examples', 'Analytical thinking', 'Why Deloitte?'],
        tips: ['Communication is key — practice speaking clearly', 'Group discussion requires leadership demonstration', 'Research Deloitte\'s service lines before interview', 'Case study preparation helps a lot', 'Show business and analytical thinking'],
    },
}

const difficultyColor = {
    'Easy': 'bg-green-50 text-green-600 border-green-200',
    'Easy-Medium': 'bg-yellow-50 text-yellow-600 border-yellow-200',
    'Medium': 'bg-orange-50 text-orange-600 border-orange-200',
    'Hard': 'bg-red-50 text-red-600 border-red-200',
    'Very Hard': 'bg-purple-50 text-purple-700 border-purple-200',
}

const typeColor = {
    'Service': 'bg-blue-50 text-blue-600',
    'Product': 'bg-purple-50 text-purple-600',
    'Consulting': 'bg-green-50 text-green-600',
}

function CompanyPrep() {
    const [selectedCompany, setSelectedCompany] = useState(null)
    const [activeTab, setActiveTab] = useState('overview')
    const [filter, setFilter] = useState('All')

    const filtered = filter === 'All' ? companies : companies.filter(c => c.type === filter)
    const data = selectedCompany ? companyData[selectedCompany.name] : null

    const tabs = [
        { id: 'overview', label: '📋 Overview' },
        { id: 'aptitude', label: '🧠 Aptitude' },
        { id: 'coding', label: '💻 Coding Topics' },
        { id: 'technical', label: '⚙️ Technical' },
        { id: 'hr', label: '🎤 HR Questions' },
        { id: 'tips', label: '💡 Tips' },
    ]

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="max-w-6xl mx-auto">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Company-wise Interview Prep</h2>
                    <p className="text-gray-500 mt-1">Select a company to see their interview pattern, questions and tips</p>
                </div>

                {/* Filter */}
                <div className="flex gap-3 mb-6">
                    {['All', 'Service', 'Product', 'Consulting'].map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${filter === f ? 'bg-purple-700 text-white border-purple-700' : 'bg-white border-gray-200 text-gray-600 hover:border-purple-300'}`}>
                            {f}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-4 gap-3 mb-8">
                    {filtered.map(company => (
                        <button key={company.name}
                            onClick={() => { setSelectedCompany(company); setActiveTab('overview') }}
                            className={`bg-white rounded-2xl border p-4 text-left transition-all hover:border-purple-300 hover:shadow-md ${selectedCompany?.name === company.name ? 'border-purple-500 bg-purple-50' : 'border-gray-100'}`}>
                            <div className="flex justify-between items-start mb-3">
                                <span className="text-2xl">{company.logo}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${typeColor[company.type]}`}>{company.type}</span>
                            </div>
                            <p className="font-bold text-gray-800">{company.name}</p>
                            <p className="text-xs text-gray-500 mt-1">{company.package}</p>
                            <span className={`text-xs px-2 py-0.5 rounded-full border mt-2 inline-block ${difficultyColor[company.difficulty]}`}>
                                {company.difficulty}
                            </span>
                        </button>
                    ))}
                </div>

                {selectedCompany && data && (
                    <div className="bg-white rounded-2xl border border-gray-100">

                        {/* Company Header */}
                        <div className="p-6 border-b border-gray-100">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-4">
                                    <span className="text-4xl">{selectedCompany.logo}</span>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-800">{selectedCompany.name}</h3>
                                        <p className="text-gray-500 text-sm">{selectedCompany.type} Company • {selectedCompany.package}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-400 mb-2">Interview Rounds</p>
                                    <div className="flex gap-2 flex-wrap justify-end">
                                        {selectedCompany.rounds.map((round, i) => (
                                            <span key={i} className="text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full border border-purple-100">
                                                {i + 1}. {round}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="flex gap-1 px-6 pt-4 border-b border-gray-100 overflow-x-auto">
                            {tabs.map(tab => (
                                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-2 rounded-t-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-purple-700 text-white' : 'text-gray-500 hover:text-purple-700'}`}>
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">

                            {activeTab === 'overview' && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-3">Interview Pattern</h4>
                                    <p className="text-sm leading-relaxed rounded-xl p-4 mb-6 border" style={{backgroundColor: 'transparent', borderColor: '#7c3aed', color: 'var(--text-primary)'}}>{data.pattern}</p>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                                            <p className="text-sm font-semibold text-blue-700 mb-1">💼 Company Type</p>
                                            <p className="text-blue-600 text-sm font-medium">{selectedCompany.type}</p>
                                        </div>
                                        <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                                            <p className="text-sm font-semibold text-green-700 mb-1">💰 Package Range</p>
                                            <p className="text-green-600 text-sm font-medium">{selectedCompany.package}</p>
                                        </div>
                                        <div className={`border rounded-xl p-4 ${difficultyColor[selectedCompany.difficulty]}`}>
                                            <p className="text-sm font-semibold mb-1">⚡ Difficulty</p>
                                            <p className="text-sm font-medium">{selectedCompany.difficulty}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'aptitude' && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-4">Aptitude Topics to Focus</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {data.aptitude.map((topic, i) => (
                                            <div key={i} className="flex items-center gap-3 bg-yellow-50 border border-yellow-100 rounded-xl px-4 py-3">
                                                <span className="text-yellow-500 font-bold text-sm">{i + 1}</span>
                                                <span className="text-sm text-gray-700">{topic}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'coding' && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-4">Coding Topics to Prepare</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {data.coding.map((topic, i) => (
                                            <div key={i} className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
                                                <span className="text-green-500">💻</span>
                                                <span className="text-sm text-gray-700">{topic}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'technical' && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-4">Technical Topics</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {data.technical.map((topic, i) => (
                                            <div key={i} className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                                                <span className="text-blue-500">⚙️</span>
                                                <span className="text-sm text-gray-700">{topic}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'hr' && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-4">Common HR Questions</h4>
                                    <div className="space-y-3">
                                        {data.hr.map((question, i) => (
                                            <div key={i} className="flex items-start gap-3 bg-purple-50 border border-purple-100 rounded-xl px-4 py-3">
                                                <span className="text-purple-500 font-bold text-sm mt-0.5">Q{i + 1}</span>
                                                <span className="text-sm text-gray-700">{question}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {activeTab === 'tips' && (
                                <div>
                                    <h4 className="font-semibold text-gray-700 mb-4">Pro Tips for {selectedCompany.name}</h4>
                                    <div className="space-y-3">
                                        {data.tips.map((tip, i) => (
                                            <div key={i} className="flex items-start gap-3 bg-orange-50 border border-orange-100 rounded-xl px-4 py-3">
                                                <span className="text-orange-500 text-lg">💡</span>
                                                <span className="text-sm text-gray-700">{tip}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                )}

                {!selectedCompany && (
                    <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                        <p className="text-4xl mb-4">🏢</p>
                        <p className="text-gray-500">Select a company above to see their interview pattern and preparation tips</p>
                    </div>
                )}

            </div>
        </div>
    )
}

export default CompanyPrep