import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

const AddQuestionModal = ({ isOpen, onClose, onAdd }) => {
    const [title, setTitle] = useState('');
    const [link, setLink] = useState('');
    const [difficulty, setDifficulty] = useState('Easy');
    const [status, setStatus] = useState('todo');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title) return;
        onAdd({ title, link, difficulty, status });
        setTitle('');
        setLink('');
        setDifficulty('Easy');
        setStatus('todo');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }}>
            <motion.div
                className="glass-panel modal-content"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                    padding: '2rem',
                    width: '100%',
                    maxWidth: '400px',
                    background: '#1e1e1e', // slightly darker/solid for modal
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h2>Add Question</h2>
                    <button onClick={onClose}><FaTimes color="white" /></button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Title</label>
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Two Sum"
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: '#2a2a2a',
                                color: 'white'
                            }}
                            autoFocus
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Link (Optional)</label>
                        <input
                            value={link}
                            onChange={(e) => setLink(e.target.value)}
                            placeholder="https://leetcode.com/..."
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: '#2a2a2a',
                                color: 'white'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Difficulty</label>
                        <select
                            value={difficulty}
                            onChange={(e) => setDifficulty(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: '#2a2a2a',
                                color: 'white'
                            }}
                        >
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Initial Status</label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #333',
                                background: '#2a2a2a',
                                color: 'white'
                            }}
                        >
                            <option value="todo">Todo</option>
                            <option value="solved">Solved (Practice)</option>
                            <option value="submitted">Submitted (LeetCode)</option>
                        </select>
                    </div>

                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                        Add Question
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default AddQuestionModal;
