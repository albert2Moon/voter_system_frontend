import { Routes, Route } from 'react-router-dom';
import AuthForm from './components/AuthForm';
import PollForm from './components/PollForm';
import PollList from './components/PollList';
import PollResults from './components/PollResults';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <Routes>
        <Route path="/" element={<AuthForm />} />
        <Route path="/polls" element={<PollList />} />
        <Route path="/polls/new" element={<PollForm />} />
        <Route path="/polls/:id/results" element={<PollResults />} />
      </Routes>
    </div>
  );
}

export default App;