import React from 'react';
import { motion } from 'framer-motion';
import { FaSync, FaTrash } from 'react-icons/fa';
import Heatmap from './Heatmap';

const Dashboard = ({ questions, username, setUsername, onSync, isSyncing, submissionCalendar }) => {
    const solvedCount = questions.filter(q => q.status === 'solved' || q.status === 'submitted').length;

    // Simple streak logic: consecutive days with at least one solved question
    const calculateStreak = () => {
        if (questions.length === 0) return 0;

        const solvedDates = questions
            .filter(q => q.status === 'solved' || q.status === 'submitted')
            .map(q => new Date(q.dateSolved).toDateString());

        if (solvedDates.length === 0) return 0;

        const uniqueDates = [...new Set(solvedDates)];
        // Sort descending
        uniqueDates.sort((a, b) => new Date(b) - new Date(a));

        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        let streak = 0;
        // check if today or yesterday has a solve to keep streak alive
        if (uniqueDates[0] === today) {
            streak = 1;
        } else if (uniqueDates[0] === yesterday) {
            streak = 0; // Streak is technically 0 for *today* until you solve, or we can say it's active from yesterday? 
            // Typically streak count includes previous connected days. 
            // Let's count backwards.
        } else {
            return 0; // Streak broken
        }

        // Logic: check consecutive days
        // This is a simplified "current streak" calculation.
        // Real logic needs careful date math. 
        // Let's trust a simple loop for now.

        let current = new Date();
        let count = 0;

        // Check if today is solved
        const isTodaySolved = uniqueDates.includes(current.toDateString());
        if (!isTodaySolved) {
            // If not solved today, check yesterday. If yesterday not solved, streak 0.
            current.setDate(current.getDate() - 1);
            if (!uniqueDates.includes(current.toDateString())) return 0;
        }

        while (true) {
            if (uniqueDates.includes(current.toDateString())) {
                count++;
                current.setDate(current.getDate() - 1);
            } else {
                break;
            }
        }
        return count;
    };

    const streak = calculateStreak();

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="glass-panel" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>👋 Hello, </span>
                    <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value.trim())}
                        placeholder="Username (e.g. XOkYAgzRLP)"
                        style={{
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '1px solid #666',
                            color: 'var(--text-color)',
                            fontSize: '1rem',
                            width: '120px',
                            outline: 'none'
                        }}
                    />
                    {username && username.includes(' ') && <span style={{ color: 'var(--danger-color)', fontSize: '0.8rem' }}>No spaces!</span>}
                </div>
                {username && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button
                            onClick={onSync}
                            disabled={isSyncing}
                            title="Sync recent submissions from LeetCode"
                            style={{
                                background: 'var(--glass-border)',
                                color: 'white',
                                padding: '0.4rem 0.8rem',
                                borderRadius: '8px',
                                fontSize: '0.8rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                cursor: isSyncing ? 'not-allowed' : 'pointer',
                                opacity: isSyncing ? 0.6 : 1
                            }}
                        >
                            <FaSync className={isSyncing ? 'spin' : ''} />
                            {isSyncing ? 'Syncing...' : 'Sync'}
                        </button>
                        <a
                            href={`https://leetcode.com/${username}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--accent-color)', textDecoration: 'none', fontSize: '0.9rem' }}
                        >
                            View Profile ↗
                        </a>
                        <button
                            onClick={onReset}
                            title="Reset all data"
                            style={{
                                background: 'rgba(248, 113, 113, 0.2)',
                                color: 'var(--danger-color)',
                                padding: '0.4rem',
                                borderRadius: '8px',
                                fontSize: '0.8rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid var(--danger-color)',
                            }}
                        >
                            <FaTrash />
                        </button>
                    </div>
                )}
            </div >

            <div className="stats-grid">
                <motion.div
                    className="glass-panel stat-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <span className="stat-value">{solvedCount}</span>
                    <span className="stat-label">Total Solved</span>
                </motion.div>

                <motion.div
                    className="glass-panel stat-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span className="stat-value">🔥 {streak}</span>
                    <span className="stat-label">Day Streak</span>
                </motion.div>

                <motion.div
                    className="glass-panel stat-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <span className="stat-value">{questions.filter(q => q.status === 'submitted').length}</span>
                    <span className="stat-label">Submitted</span>
                </motion.div>
            </div>

            <Heatmap submissionCalendar={submissionCalendar} />
        </div >
    );
};

export default Dashboard;

