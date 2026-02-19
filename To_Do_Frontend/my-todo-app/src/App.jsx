import React, { useState } from 'react';
import { 
  Search, Plus, Calendar, CheckCircle2, Circle, LayoutGrid, Clock, 
  Briefcase, Home, BarChart3 
} from 'lucide-react';

const TaskManager = () => {
  // 1. STATE MANAGEMENT
  const [tasks, setTasks] = useState([
    { id: 1, text: "Finalize Project Proposal", completed: false, priority: "High", category: "Work", dueDate: "Today" },
    { id: 2, text: "Review client feedback", completed: true, priority: "Medium", category: "Work", dueDate: "Fri, Nov 17" },
    { id: 3, text: "Prepare presentation slides", completed: false, priority: "High", category: "Work", dueDate: "Tomorrow" },
  ]);
  const [search, setSearch] = useState("");

  // 2. CALCULATED LOGIC (Derived State)
  const completedCount = tasks.filter(t => t.completed).length;

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="flex h-screen bg-blue-50 p-8 font-sans">
      {/* SIDEBAR */}
      <div className="w-64 bg-[#1e293b] rounded-l-3xl p-6 text-white flex flex-col gap-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <CheckCircle2 size={20} />
          </div>
          <h2 className="font-bold text-xl tracking-tight">TaskMaster</h2>
        </div>

        <nav className="space-y-2">
          <NavItem icon={<LayoutGrid size={18}/>} label="Inbox" active />
          <NavItem icon={<Clock size={18}/>} label="Today" />
          <NavItem icon={<Calendar size={18}/>} label="Upcoming" />
          <div className="pt-4 pb-2 text-xs uppercase text-slate-500 font-bold">Categories</div>
          <NavItem icon={<Briefcase size={18}/>} label="Work" />
          <NavItem icon={<Home size={18}/>} label="Personal" />
        </nav>

        {/* Category Breakdown Mockup */}
        <div className="mt-auto bg-white/5 p-4 rounded-xl">
          <p className="text-xs text-slate-400 mb-2">Category Breakdown</p>
          <div className="flex items-end gap-2 h-16">
            <div className="w-full bg-blue-400 rounded-t" style={{height: '60%'}}></div>
            <div className="w-full bg-blue-500 rounded-t" style={{height: '80%'}}></div>
            <div className="w-full bg-blue-300 rounded-t" style={{height: '40%'}}></div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 bg-white rounded-r-3xl p-10 shadow-xl overflow-y-auto relative">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">My Tasks</h1>
            <p className="text-slate-400 text-sm">You have {tasks.length - completedCount} tasks for today</p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-4 border border-slate-100">

            <BarChart3 className="text-blue-500" />
          </div>
        </header>

        {/* SEARCH & FILTERS */}
        <div className="flex gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Find your tasks..." 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
            Filter: All
          </button>
        </div>

        {/* TASK LIST */}
        <div className="space-y-4">
          {tasks.filter(t => t.text.toLowerCase().includes(search.toLowerCase())).map(task => (
            <div 
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`flex items-center justify-between p-5 rounded-2xl border transition-all cursor-pointer group
                ${task.completed ? 'bg-slate-50 border-transparent opacity-60' : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200'}
                ${task.priority === 'High' && !task.completed ? 'border-l-4 border-l-red-400' : ''}`}
            >
              <div className="flex items-center gap-4">
                {task.completed ? 
                  <CheckCircle2 className="text-blue-500" /> : 
                  <Circle className="text-slate-300 group-hover:text-blue-400" />
                }
                <div>
                  <h3 className={`font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                    {task.text}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar size={12} /> Due: {task.dueDate}
                    </span>
                  </div>
                </div>
              </div>

              {task.priority === 'High' && (
                <span className="px-3 py-1 bg-red-50 text-red-500 text-xs font-bold rounded-full">High</span>
              )}
            </div>
          ))}
        </div>

        {/* FAB (Floating Action Button) */}
        <button className="absolute bottom-8 right-8 w-14 h-14 bg-[#1e293b] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
          <Plus size={28} />
        </button>
      </div>
    </div>
  );
};

// Helper Component for Sidebar Items
const NavItem = ({ icon, label, active = false }) => (
  <div className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${active ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30' : 'text-slate-400 hover:bg-white/5'}`}>
    {icon}
    <span className="font-medium">{label}</span>
  </div>
);

export default TaskManager;

