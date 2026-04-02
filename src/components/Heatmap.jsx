
import React from 'react';
import { motion } from 'framer-motion';

const Heatmap = ({ submissionCalendar }) => {
    if (!submissionCalendar) return null;

    let calendarData = {};
    try {
        calendarData = JSON.parse(submissionCalendar);
    } catch (e) {
        console.error("Failed to parse submissionCalendar", e);
        return null;
    }

    if (!calendarData) return null;

    const totalSubmissions = Object.values(calendarData).reduce((a, b) => a + b, 0);

    // Generate last 365 days
    const days = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        days.push(d);
    }

    const getColor = (count) => {
        if (!count) return 'rgba(255, 255, 255, 0.1)';
        if (count <= 3) return '#0e4429'; // Low
        if (count <= 6) return '#006d32';
        if (count <= 9) return '#26a641';
        return '#39d353'; // High
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#ccc', fontSize: '0.9rem' }}>
                <span>{totalSubmissions} submissions in the past year</span>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(53, 1fr)',
                gap: '3px',
                overflowX: 'auto' // Handle small screens
            }}>
                {days.map((date, index) => {
                    // Normalize date to timestamp at 00:00:00 UTC for matching (simplified)
                    // LeetCode keys are unix timestamps. We need to match roughly.
                    // Actually LeetCode timestamps are seconds. 
                    // Let's find if there is a submission on this day.

                    // Helper to check if a timestamp falls on this day locally
                    const startOfDay = new Date(date).setHours(0, 0, 0, 0) / 1000;
                    const endOfDay = new Date(date).setHours(23, 59, 59, 999) / 1000;

                    let count = 0;
                    Object.keys(calendarData).forEach(ts => {
                        if (ts >= startOfDay && ts <= endOfDay) {
                            count += calendarData[ts];
                        }
                    });

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: index * 0.001 }}
                            title={`${date.toDateString()}: ${count} submissions`}
                            style={{
                                width: '10px',
                                height: '10px',
                                backgroundColor: getColor(count),
                                borderRadius: '2px'
                            }}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default Heatmap;
