import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { FaPlus } from 'react-icons/fa';
import Dashboard from './components/Dashboard';
import QuestionList from './components/QuestionList';
import AddQuestionModal from './components/AddQuestionModal';
import { fetchLeetCodeData } from './leetcodeService';
import './App.css';

function App() {
  const [questions, setQuestions] = useState(() => {
    const saved = localStorage.getItem('lc-questions');
    return saved ? JSON.parse(saved) : [];
  });

  const [username, setUsername] = useState(() => {
    return localStorage.getItem('lc-username') || '';
  });

  const [activeTab, setActiveTab] = useState('all'); // 'all', 'todo', 'solved'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const [submissionCalendar, setSubmissionCalendar] = useState(() => {
    return localStorage.getItem('lc-calendar') || null;
  });

  useEffect(() => {
    localStorage.setItem('lc-questions', JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem('lc-username', username);
  }, [username]);

  useEffect(() => {
    if (submissionCalendar) {
      localStorage.setItem('lc-calendar', submissionCalendar);
    }
  }, [submissionCalendar]);



  const addQuestion = ({ title, link, difficulty, status }) => {
    const newQuestion = {
      id: uuidv4(),
      title,
      link,
      difficulty,
      status: status || 'todo',
      dateSolved: (status === 'solved' || status === 'submitted') ? new Date().toISOString() : null
    };
    setQuestions([newQuestion, ...questions]);
  };

  const handleSync = async () => {
    if (!username) {
      alert('Please enter a LeetCode username first.');
      return;
    }

    // Auto-fix common issues: trim spaces if any slipped through
    const safeUsername = username.trim();
    if (safeUsername !== username) {
      setUsername(safeUsername);
    }

    setIsSyncing(true);
    const data = await fetchLeetCodeData(safeUsername);

    if (data && data.recentSubmissions) {
      const recentSubmissions = data.recentSubmissions;

      // Update calendar if available
      if (data.matchedUser && data.matchedUser.submissionCalendar) {
        setSubmissionCalendar(data.matchedUser.submissionCalendar);
      }

      // Filter out duplicates (check by titleSlug or title)
      const existingTitles = new Set(questions.map(q => q.title.toLowerCase())); // simple duplicate check
      const newQuestions = [];

      recentSubmissions.forEach(sub => {
        // LeetCode API returns titleSlug like "two-sum", title like "Two Sum"
        if (!existingTitles.has(sub.title.toLowerCase())) {
          newQuestions.push({
            id: uuidv4(),
            title: sub.title,
            link: `https://leetcode.com/problems/${sub.titleSlug}/`,
            difficulty: 'Unknown', // API at this level doesn't give difficulty easily without more complex queries, defaulting
            status: 'submitted',
            dateSolved: new Date(sub.timestamp * 1000).toISOString()
          });
          existingTitles.add(sub.title.toLowerCase());
        }
      });

      if (newQuestions.length > 0) {
        setQuestions(prev => [...newQuestions, ...prev]);
        alert(`Synced ${newQuestions.length} new questions!`);
      } else {
        alert('No new unique submissions found to sync.');
      }
    } else {
      alert('Failed to sync. Please check the username or try again later.');
    }
    setIsSyncing(false);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to delete ALL data? This cannot be undone.')) {
      setQuestions([]);
      setUsername('');
      setSubmissionCalendar(null);
      localStorage.removeItem('lc-questions');
      localStorage.removeItem('lc-username');
      localStorage.removeItem('lc-calendar');
    }
  };

  // Cycle status: Todo -> Solved (Not Submitted) -> Submitted -> Todo
  const toggleStatus = (id) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        let newStatus = 'todo';
        let newDate = q.dateSolved;

        if (q.status === 'todo') {
          newStatus = 'solved'; // Yellow tick
          newDate = new Date().toISOString(); // Mark solved date
        } else if (q.status === 'solved') {
          newStatus = 'submitted'; // Green double tick
          // Keep date
        } else {
          newStatus = 'todo';
          newDate = null;
        }

        return { ...q, status: newStatus, dateSolved: newDate };
      }
      return q;
    }));
  };

  const deleteQuestion = (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const filteredQuestions = questions.filter(q => {
    if (activeTab === 'all') return true;
    if (activeTab === 'todo') return q.status === 'todo';
    if (activeTab === 'solved') return q.status === 'solved' || q.status === 'submitted';
    return true;
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>LeetCode Tracker</h1>
        <p>Track your daily grind and streaks</p>
      </header>

      <Dashboard
        questions={questions}
        username={username}
        setUsername={setUsername}
        onSync={handleSync}
        isSyncing={isSyncing}
        submissionCalendar={submissionCalendar}
        onReset={handleReset}
      />

      <div className="controls">
        <div className="tab-group glass-panel">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All
          </button>
          <button
            className={`tab-btn ${activeTab === 'todo' ? 'active' : ''}`}
            onClick={() => setActiveTab('todo')}
          >
            Todo
          </button>
          <button
            className={`tab-btn ${activeTab === 'solved' ? 'active' : ''}`}
            onClick={() => setActiveTab('solved')}
          >
            Solved
          </button>
        </div>

        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <FaPlus style={{ marginRight: '0.5rem' }} /> Add New
        </button>
      </div>

      <QuestionList
        questions={filteredQuestions}
        onToggleStatus={toggleStatus}
        onDelete={deleteQuestion}
      />

      <AddQuestionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addQuestion}
      />
    </div>
  );
}

export default App;
