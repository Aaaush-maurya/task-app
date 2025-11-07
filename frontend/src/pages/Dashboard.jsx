import React, { useEffect, useState } from 'react';
import api from '../api/axiosInstance';

export default function Dashboard(){
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/tasks' + (q ? '?q='+encodeURIComponent(q) : ''));
      setTasks(data);
    } catch (err) {
      console.error('Failed to load tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ load(); }, []);

  const add = async (e) => {
    e?.preventDefault();
    if (!title.trim()) return;
    try {
      await api.post('/tasks', { title, description });
      setTitle('');
      setDescription('');
      load();
    } catch (err) {
      console.error('Failed to add task:', err);
    }
  };

  const toggle = async (t) => {
    try {
      await api.put('/tasks/'+t._id, { completed: !t.completed });
      load();
    } catch (err) {
      console.error('Failed to update task:', err);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete('/tasks/'+id);
      load();
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">My Tasks</h1>
        <p className="text-gray-600">Manage your tasks efficiently</p>
        {totalCount > 0 && (
          <div className="mt-4 flex items-center gap-4">
            <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
              <span className="font-semibold">{totalCount}</span> Total
            </div>
            <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg">
              <span className="font-semibold">{completedCount}</span> Completed
            </div>
            <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg">
              <span className="font-semibold">{totalCount - completedCount}</span> Pending
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Search Tasks</h2>
        <div className="flex gap-2">
          <input 
            value={q} 
            onChange={e=>setQ(e.target.value)} 
            onKeyPress={e => e.key === 'Enter' && load()}
            placeholder="Search tasks by title..." 
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
          />
          <button 
            onClick={load}
            className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-2 rounded-lg transition duration-200 font-medium"
          >
            Search
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Task</h2>
        <form onSubmit={add} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Task Title *</label>
            <input 
              value={title} 
              onChange={e=>setTitle(e.target.value)} 
              placeholder="Enter task title" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <textarea 
              value={description} 
              onChange={e=>setDescription(e.target.value)} 
              placeholder="Enter task description"
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none" 
            />
          </div>
          <button 
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200 font-semibold shadow-md hover:shadow-lg"
          >
            Add Task
          </button>
        </form>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading tasks...</p>
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No tasks found</h3>
          <p className="text-gray-500">Create your first task to get started!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map(t=>(
            <div 
              key={t._id} 
              className={`bg-white rounded-lg shadow-md p-6 border-l-4 transition-all duration-200 ${
                t.completed 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-blue-500 hover:shadow-lg'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className={`text-xl font-semibold mb-2 ${
                    t.completed 
                      ? 'line-through text-gray-500' 
                      : 'text-gray-800'
                  }`}>
                    {t.title}
                  </div>
                  {t.description && (
                    <div className={`text-sm mb-3 ${
                      t.completed ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {t.description}
                    </div>
                  )}
                  <div className="text-xs text-gray-400">
                    Created: {new Date(t.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button 
                    onClick={() => toggle(t)} 
                    className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                      t.completed
                        ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    {t.completed ? 'Undo' : 'Complete'}
                  </button>
                  <button 
                    onClick={() => remove(t._id)} 
                    className="px-4 py-2 bg-red-100 text-red-800 rounded-lg font-medium hover:bg-red-200 transition duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
