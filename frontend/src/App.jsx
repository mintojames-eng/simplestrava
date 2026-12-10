import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  checkHealth,
  createActivity,
  deleteActivity,
  fetchActivities,
  getFriendlyErrorMessage,
  updateActivity
} from './services/api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Activities from './pages/Activities';
import ActivityDetails from './pages/ActivityDetails';
import Dashboard from './pages/Dashboard';
import AddActivity from './pages/AddActivity';
import EditActivity from './pages/EditActivity';

export default function App() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [apiStatus, setApiStatus] = useState('checking');

  const loadActivities = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      setApiStatus('checking');
      const [data] = await Promise.all([
        fetchActivities(),
        checkHealth().then(() => setApiStatus('connected')).catch(() => setApiStatus('offline'))
      ]);
      setActivities(data);
    } catch (err) {
      setApiStatus('offline');
      setError(getFriendlyErrorMessage(err, 'Unable to load activities.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadActivities();
  }, [loadActivities]);

  const handleAddActivity = async (formData) => {
    const created = await createActivity(formData);
    setActivities((prev) => [created, ...prev]);
    setSuccessMessage('Activity added successfully.');
    return created;
  };

  const handleUpdateActivity = async (id, formData) => {
    const updated = await updateActivity(id, formData);
    setActivities((prev) => prev.map((item) => (item._id === id ? updated : item)));
    setSuccessMessage('Activity updated successfully.');
    return updated;
  };

  const handleDeleteActivity = async (id) => {
    await deleteActivity(id);
    setActivities((prev) => prev.filter((item) => item._id !== id));
    setSuccessMessage('Activity deleted successfully.');
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  activities={activities}
                  loading={loading}
                  error={error}
                  onRetry={loadActivities}
                />
              }
            />
            <Route
              path="/activities"
              element={
                <Activities
                  activities={activities}
                  loading={loading}
                  error={error}
                  successMessage={successMessage}
                  onClearSuccess={() => setSuccessMessage('')}
                  onRetry={loadActivities}
                  onDeleteActivity={handleDeleteActivity}
                />
              }
            />
            <Route
              path="/activities/:id"
              element={
                <ActivityDetails
                  onDeleteActivity={handleDeleteActivity}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <Dashboard
                  activities={activities}
                  loading={loading}
                  error={error}
                  onRetry={loadActivities}
                />
              }
            />
            <Route
              path="/add-activity"
              element={<AddActivity onAddActivity={handleAddActivity} />}
            />
            <Route
              path="/edit-activity/:id"
              element={<EditActivity onUpdateActivity={handleUpdateActivity} />}
            />
          </Routes>
        </main>
        <Footer apiStatus={apiStatus} />
      </div>
    </BrowserRouter>
  );
}
