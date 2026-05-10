import { useState, useEffect } from 'react'
import { trackAptitude } from '../utils/tracker'

const aptitudeData = {
    Quantitative: [
        { id: 1, question: 'A train travels 360 km in 4 hours. What is its speed in km/h?', options: ['80', '90', '100', '120'], answer: 1, explanation: 'Speed = Distance/Time = 360/4 = 90 km/h' },
        { id: 2, question: 'If 20% of a number is 50, what is the number?', options: ['200', '250', '300', '150'], answer: 1, explanation: '20% of x = 50 → x = 50/0.20 = 250' },
        { id: 3, question: 'What is the simple interest on ₹5000 at 8% per annum for 3 years?', options: ['₹1000', '₹1200', '₹1500', '₹1800'], answer: 1, explanation: 'SI = P×R×T/100 = 5000×8×3/100 = ₹1200' },
        { id: 4, question: 'A shopkeeper sells an item for ₹480 at a profit of 20%. What is the cost price?', options: ['₹380', '₹400', '₹420', '₹450'], answer: 1, explanation: 'CP = SP/1.20 = 480/1.20 = ₹400' },
        { id: 5, question: 'The ratio of two numbers is 3:5 and their sum is 160. Find the larger number.', options: ['60', '80', '100', '120'], answer: 2, explanation: '3x + 5x = 160 → x = 20. Larger = 5×20 = 100' },
        { id: 6, question: 'If a car covers 240 km in 3 hours, how long will it take to cover 400 km?', options: ['4 hrs', '5 hrs', '6 hrs', '4.5 hrs'], answer: 1, explanation: 'Speed = 240/3 = 80 km/h. Time = 400/80 = 5 hours' },
        { id: 7, question: 'What is 15% of 800?', options: ['100', '110', '120', '130'], answer: 2, explanation: '15% of 800 = 0.15 × 800 = 120' },
        { id: 8, question: 'A number increased by 25% gives 100. What is the original number?', options: ['70', '75', '80', '85'], answer: 2, explanation: 'x × 1.25 = 100 → x = 100/1.25 = 80' },
        { id: 9, question: 'Find the average of: 12, 18, 24, 30, 36', options: ['22', '24', '26', '28'], answer: 1, explanation: 'Average = (12+18+24+30+36)/5 = 120/5 = 24' },
        { id: 10, question: 'Two pipes fill a tank in 6 and 8 hours. How long together?', options: ['3.2 hrs', '3.4 hrs', '3.6 hrs', '4 hrs'], answer: 1, explanation: 'Combined rate = 1/6 + 1/8 = 7/24. Time = 24/7 ≈ 3.43 hrs' },
    ],
    Reasoning: [
        { id: 11, question: 'If A=1, B=2, C=3... what does "CAB" equal as a sum?', options: ['5', '6', '7', '8'], answer: 1, explanation: 'C=3, A=1, B=2. Sum = 3+1+2 = 6' },
        { id: 12, question: 'Find the odd one out: Apple, Mango, Carrot, Banana', options: ['Apple', 'Mango', 'Carrot', 'Banana'], answer: 2, explanation: 'Carrot is a vegetable, rest are fruits.' },
        { id: 13, question: 'If BOOK is coded as CPPL, how is DESK coded?', options: ['EFTL', 'EFLT', 'DFTL', 'EFTK'], answer: 0, explanation: 'Each letter is shifted by +1. D→E, E→F, S→T, K→L = EFTL' },
        { id: 14, question: 'In a row, Ram is 7th from left and 5th from right. How many students are in the row?', options: ['10', '11', '12', '13'], answer: 1, explanation: 'Total = 7 + 5 - 1 = 11' },
        { id: 15, question: 'Complete the series: 2, 6, 12, 20, 30, ?', options: ['40', '42', '44', '46'], answer: 1, explanation: 'Differences: 4,6,8,10,12. Next = 30+12 = 42' },
        { id: 16, question: 'If today is Monday, what day will it be after 100 days?', options: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], answer: 1, explanation: '100 = 14×7 + 2. Monday + 2 = Wednesday' },
        { id: 17, question: 'Which number comes next: 1, 4, 9, 16, 25, ?', options: ['30', '35', '36', '49'], answer: 2, explanation: 'These are perfect squares: 1²,2²,3²,4²,5²,6²=36' },
        { id: 18, question: 'A is father of B. B is sister of C. How is A related to C?', options: ['Uncle', 'Father', 'Grandfather', 'Brother'], answer: 1, explanation: 'A is father of B, and B is sister of C, so A is also father of C.' },
        { id: 19, question: 'Mirror image: if clock shows 9:30, what is the mirror image time?', options: ['2:30', '3:30', '2:00', '3:00'], answer: 0, explanation: 'Mirror time = 11:60 - original. 11:60 - 9:30 = 2:30' },
        { id: 20, question: 'Find missing: 3, 7, 13, 21, 31, ?', options: ['41', '43', '45', '47'], answer: 1, explanation: 'Differences: 4,6,8,10,12. Next = 31+12 = 43' },
    ],
    Verbal: [
        { id: 21, question: 'Choose the synonym of "Abundant":', options: ['Scarce', 'Plentiful', 'Limited', 'Rare'], answer: 1, explanation: '"Abundant" means existing in large quantities — synonym is "Plentiful".' },
        { id: 22, question: 'Choose the antonym of "Transparent":', options: ['Clear', 'Obvious', 'Opaque', 'Bright'], answer: 2, explanation: 'Antonym of transparent (see-through) is opaque (cannot see through).' },
        { id: 23, question: 'Fill in the blank: She _____ to the market every day.', options: ['go', 'goes', 'going', 'gone'], answer: 1, explanation: 'Third person singular (She) uses "goes" in simple present tense.' },
        { id: 24, question: 'Identify the correct spelling:', options: ['Accomodation', 'Accommodation', 'Acommodation', 'Acomodation'], answer: 1, explanation: 'Correct spelling is "Accommodation" — double c and double m.' },
        { id: 25, question: 'Choose the correctly punctuated sentence:', options: ["Its a beautiful day", "It's a beautiful day", "Its' a beautiful day", "It,s a beautiful day"], answer: 1, explanation: '"It\'s" is the contraction of "It is" — requires an apostrophe.' },
        { id: 26, question: 'Choose the synonym of "Diligent":', options: ['Lazy', 'Hardworking', 'Careless', 'Slow'], answer: 1, explanation: '"Diligent" means showing care and effort — synonym is "Hardworking".' },
        { id: 27, question: 'Fill in: Neither Ram nor Shyam _____ present.', options: ['are', 'were', 'was', 'have been'], answer: 2, explanation: 'With "neither...nor", verb agrees with the subject closest to it (Shyam = singular) → "was".' },
        { id: 28, question: 'Choose the antonym of "Verbose":', options: ['Talkative', 'Wordy', 'Concise', 'Lengthy'], answer: 2, explanation: '"Verbose" means using too many words. Antonym is "Concise" (brief and clear).' },
        { id: 29, question: 'Identify the correct sentence:', options: ['He don\'t know', 'He doesn\'t knows', 'He doesn\'t know', 'He do not knows'], answer: 2, explanation: 'Correct form is "He doesn\'t know" — third person singular uses doesn\'t + base verb.' },
        { id: 30, question: 'Choose the synonym of "Eloquent":', options: ['Silent', 'Fluent', 'Confused', 'Dull'], answer: 1, explanation: '"Eloquent" means expressing well in speech — synonym is "Fluent".' },
    ],
}

const TIMER_SECONDS = 30

const topicColors = {
    Quantitative: 'bg-blue-50 text-blue-700 border-blue-200',
    Reasoning: 'bg-purple-50 text-purple-700 border-purple-200',
    Verbal: 'bg-green-50 text-green-700 border-green-200',
}

function Aptitude() {
    const [selectedTopic, setSelectedTopic] = useState('Quantitative')
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selectedOption, setSelectedOption] = useState(null)
    const [submitted, setSubmitted] = useState(false)
    const [score, setScore] = useState({ Quantitative: 0, Reasoning: 0, Verbal: 0 })
    const [finished, setFinished] = useState(false)
    const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS)
    const [timerActive, setTimerActive] = useState(true)
    const [timedOut, setTimedOut] = useState(false)

    const questions = aptitudeData[selectedTopic]
    const current = questions[currentIndex]
    const totalQuestions = questions.length

    useEffect(() => {
        if (!timerActive || submitted || finished) return
        if (timeLeft === 0) {
            setTimedOut(true)
            setSubmitted(true)
            return
        }
        const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000)
        return () => clearTimeout(timer)
    }, [timeLeft, timerActive, submitted, finished])

    const handleSubmit = () => {
        if (selectedOption === null) return
        setSubmitted(true)
        setTimerActive(false)
        const isCorrect = selectedOption === current.answer
        if (isCorrect) {
            setScore({ ...score, [selectedTopic]: score[selectedTopic] + 1 })
        }
        trackAptitude(selectedTopic, current.id, current.question, isCorrect)
    }

    const handleNext = () => {
        if (currentIndex + 1 >= totalQuestions) {
            setFinished(true)
        } else {
            setCurrentIndex(currentIndex + 1)
            setSelectedOption(null)
            setSubmitted(false)
            setTimedOut(false)
            setTimeLeft(TIMER_SECONDS)
            setTimerActive(true)
        }
    }

    const handleTopicChange = (topic) => {
        setSelectedTopic(topic)
        setCurrentIndex(0)
        setSelectedOption(null)
        setSubmitted(false)
        setFinished(false)
        setTimedOut(false)
        setTimeLeft(TIMER_SECONDS)
        setTimerActive(true)
    }

    const totalScore = Object.values(score).reduce((a, b) => a + b, 0)
    const timerColor = timeLeft <= 10 ? 'text-red-500' : timeLeft <= 20 ? 'text-yellow-500' : 'text-green-600'
    const timerBg = timeLeft <= 10 ? 'bg-red-50 border-red-200' : timeLeft <= 20 ? 'bg-yellow-50 border-yellow-200' : 'bg-green-50 border-green-200'

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">
            <div className="max-w-4xl mx-auto">

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Aptitude Practice</h2>
                    <p className="text-gray-500 mt-1">30 seconds per question • Quantitative, Reasoning & Verbal</p>
                </div>

                {/* Score Cards */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    {Object.keys(score).map(topic => (
                        <div key={topic} className="bg-white rounded-xl border border-gray-100 p-4">
                            <p className="text-xs text-gray-400 mb-1">{topic}</p>
                            <p className="text-2xl font-bold text-purple-700">{score[topic]}<span className="text-sm text-gray-400 font-normal">/{aptitudeData[topic].length}</span></p>
                        </div>
                    ))}
                    <div className="bg-purple-50 rounded-xl border border-purple-100 p-4">
                        <p className="text-xs text-purple-400 mb-1">Total Score</p>
                        <p className="text-2xl font-bold text-purple-700">{totalScore}<span className="text-sm text-purple-400 font-normal">/30</span></p>
                    </div>
                </div>

                {/* Topic Tabs */}
                <div className="flex gap-3 mb-8">
                    {Object.keys(aptitudeData).map(topic => (
                        <button key={topic} onClick={() => handleTopicChange(topic)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-all ${selectedTopic === topic ? 'bg-purple-700 text-white border-purple-700' : 'bg-white border-gray-200 text-gray-600 hover:border-purple-300'}`}>
                            {topic}
                        </button>
                    ))}
                </div>

                {/* Question Card */}
                {finished ? (
                    <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
                        <p className="text-5xl mb-4">🎉</p>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Section Complete!</h3>
                        <p className="text-gray-500 mb-2">You scored <span className="text-purple-700 font-bold">{score[selectedTopic]}/{totalQuestions}</span> in {selectedTopic}</p>
                        <p className="text-gray-400 text-sm mb-6">Overall: {totalScore}/30 across all sections</p>
                        <div className="flex justify-center gap-3">
                            <button onClick={() => handleTopicChange(selectedTopic)}
                                className="bg-purple-700 text-white px-8 py-3 rounded-xl font-medium hover:bg-purple-800">
                                Retry Section
                            </button>
                            {Object.keys(aptitudeData).filter(t => t !== selectedTopic).map(t => (
                                <button key={t} onClick={() => handleTopicChange(t)}
                                    className="border border-purple-200 text-purple-700 px-5 py-3 rounded-xl font-medium hover:bg-purple-50">
                                    Try {t}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-gray-100 p-8">

                        <div className="flex justify-between items-center mb-6">
                            <span className={`text-xs px-3 py-1 rounded-full border ${topicColors[selectedTopic]}`}>{selectedTopic}</span>
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-400">Q {currentIndex + 1}/{totalQuestions}</span>
                                {/* Timer */}
                                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-xl border text-sm font-bold ${timerBg} ${timerColor}`}>
                                    ⏱ {timeLeft}s
                                </div>
                            </div>
                        </div>

                        {/* Progress bar */}
                        <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2">
                            <div className="bg-purple-600 h-1.5 rounded-full transition-all"
                                style={{ width: `${(currentIndex / totalQuestions) * 100}%` }} />
                        </div>

                        {/* Timer bar */}
                        <div className="w-full bg-gray-100 rounded-full h-1 mb-8">
                            <div className={`h-1 rounded-full transition-all ${timeLeft <= 10 ? 'bg-red-500' : timeLeft <= 20 ? 'bg-yellow-400' : 'bg-green-500'}`}
                                style={{ width: `${(timeLeft / TIMER_SECONDS) * 100}%` }} />
                        </div>

                        <h3 className="text-lg font-semibold text-gray-800 mb-6">{current.question}</h3>

                        <div className="space-y-3 mb-8">
                            {current.options.map((option, i) => {
                                let style = 'border-gray-200 text-gray-700 hover:border-purple-300'
                                if (submitted) {
                                    if (i === current.answer) style = 'border-green-400 bg-green-50 text-green-700'
                                    else if (i === selectedOption && selectedOption !== current.answer) style = 'border-red-400 bg-red-50 text-red-700'
                                } else if (selectedOption === i) {
                                    style = 'border-purple-500 bg-purple-50 text-purple-700'
                                }
                                return (
                                    <button key={i} onClick={() => !submitted && setSelectedOption(i)}
                                        className={`w-full text-left px-5 py-3.5 rounded-xl border text-sm transition-all ${style}`}>
                                        <span className="font-medium mr-3">{String.fromCharCode(65 + i)}.</span>{option}
                                    </button>
                                )
                            })}
                        </div>

                        {timedOut && !selectedOption && (
                            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700 mb-4">
                                ⏰ Time's up! You didn't answer in time.
                            </div>
                        )}

                        {submitted && (
                            <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-800 mb-6">
                                💡 <strong>Explanation:</strong> {current.explanation}
                            </div>
                        )}

                        <div className="flex gap-3">
                            {!submitted ? (
                                <button onClick={handleSubmit} disabled={selectedOption === null}
                                    className="flex-1 bg-purple-700 text-white py-3 rounded-xl font-medium hover:bg-purple-800 disabled:opacity-40">
                                    Submit Answer
                                </button>
                            ) : (
                                <button onClick={handleNext}
                                    className="flex-1 bg-purple-700 text-white py-3 rounded-xl font-medium hover:bg-purple-800">
                                    {currentIndex + 1 >= totalQuestions ? 'Finish Section' : 'Next Question →'}
                                </button>
                            )}
                        </div>

                    </div>
                )}

            </div>
        </div>
    )
}

export default Aptitude