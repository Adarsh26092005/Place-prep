const getKey = () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    return user ? `placeprep_progress_${user.email}` : 'placeprep_progress_guest'
}

export const getProgress = () => JSON.parse(localStorage.getItem(getKey()) || JSON.stringify({
    dsa: {},
    aptitude: { Quantitative: {}, Reasoning: {}, Verbal: {} },
    interviews: [],
    resume_built: false,
    jobs_applied: [],
    projects_added: 0,
    activity: {},
}))

export const saveProgress = (data) => localStorage.setItem(getKey(), JSON.stringify(data))

export const trackDSA = (problemId, title, topic, status) => {
    const p = getProgress()
    const prev = p.dsa[problemId]
    const today = new Date().toISOString().split('T')[0]
    p.dsa[problemId] = {
        id: problemId, title, topic, status,
        attempts: (prev?.attempts || 0) + 1,
        firstAttempt: prev?.firstAttempt || new Date().toISOString(),
        lastAttempt: new Date().toISOString(),
        improved: prev && prev.status !== 'solved' && status === 'solved',
        solvedDate: status === 'solved' ? today : null,
    }
    if (!p.activity) p.activity = {}
    if (status === 'solved') {
        p.activity[today] = (p.activity[today] || 0) + 1
    } else if (prev?.status === 'solved') {
        p.activity[today] = Math.max((p.activity[today] || 1) - 1, 0)
    }
    saveProgress(p)
}

export const trackAptitude = (topic, questionId, question, correct) => {
    const p = getProgress()
    if (!p.aptitude[topic]) p.aptitude[topic] = {}
    const prev = p.aptitude[topic][questionId]
    p.aptitude[topic][questionId] = {
        id: questionId, question, correct,
        attempts: (prev?.attempts || 0) + 1,
        firstCorrect: prev?.firstCorrect || (correct ? new Date().toISOString() : null),
        lastAttempt: new Date().toISOString(),
        improved: prev && !prev.correct && correct,
    }
    saveProgress(p)
}

export const trackInterview = (role, questionsAnswered, score) => {
    const p = getProgress()
    p.interviews.push({ role, questionsAnswered, score, date: new Date().toISOString() })
    saveProgress(p)
}

export const trackResume = () => {
    const p = getProgress()
    p.resume_built = true
    saveProgress(p)
}

export const trackJobApplied = (jobId, title, company) => {
    const p = getProgress()
    if (!p.jobs_applied.find(j => j.jobId === jobId)) {
        p.jobs_applied.push({ jobId, title, company, date: new Date().toISOString() })
        saveProgress(p)
    }
}

export const trackProject = () => {
    const p = getProgress()
    p.projects_added = (p.projects_added || 0) + 1
    saveProgress(p)
}