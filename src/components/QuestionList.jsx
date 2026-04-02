import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaCheckDouble, FaRegCircle, FaTrash } from 'react-icons/fa';

/**
 * Status icons:
 * - todo: FaRegCircle (Empty)
 * - solved: FaCheck (Single Check - Yellow)
 * - submitted: FaCheckDouble (Double Check - Green)
 */

const QuestionList = ({ questions, onToggleStatus, onDelete }) => {
    const getStatusIcon = (status) => {
        switch (status) {
            case 'submitted':
                return <FaCheckDouble className="icon-submitted" color="#4ade80" size={20} />;
            case 'solved':
                return <FaCheck className="icon-solved" color="#facc15" size={20} />;
            default:
                return <FaRegCircle className="icon-todo" color="#666" size={20} />;
        }
    };

    if (questions.length === 0) {
        return <div className="empty-state">No questions tracked yet. Start by adding one!</div>;
    }

    return (
        <div className="question-list">
            <AnimatePresence>
                {questions.map((q) => (
                    <motion.div
                        key={q.id}
                        className="glass-panel question-item"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        layout
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '1rem',
                            marginBottom: '1rem'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <button
                                onClick={() => onToggleStatus(q.id)}
                                title="Click to cycle status"
                                style={{ background: 'none', padding: 0 }}
                            >
                                {getStatusIcon(q.status)}
                            </button>
                            <div>
                                <a
                                    href={q.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        color: 'white',
                                        textDecoration: 'none',
                                        fontWeight: 'bold',
                                        fontSize: '1.1rem'
                                    }}
                                >
                                    {q.title}
                                </a>
                                <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                                    <span className={`badge ${q.difficulty.toLowerCase()}`} style={{
                                        marginRight: '0.5rem',
                                        color: q.difficulty === 'Easy' ? '#4ade80' : q.difficulty === 'Medium' ? '#facc15' : '#f87171'
                                    }}>
                                        {q.difficulty}
                                    </span>
                                    {q.dateSolved && <span>• Solved: {new Date(q.dateSolved).toLocaleDateString()}</span>}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => onDelete(q.id)}
                            style={{ background: 'none', color: '#666', opacity: 0.5 }}
                            title="Delete question"
                        >
                            <FaTrash />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default QuestionList;
