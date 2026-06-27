import React from 'react';
import { Terminal, Award, BookOpen, CheckSquare, Play, RefreshCw, Code, ArrowRight, UserCheck, Check } from 'lucide-react';

export default function Dashboard() {
  // Student Portal State
  const [studentName, setStudentName] = React.useState('Vivek Karthik');
  const [selectedCourse, setSelectedCourse] = React.useState('Full Stack Web Development');
  
  // Lesson Roadmap State
  const [lessons, setLessons] = React.useState([
    { id: 1, title: 'Introduction to HTML & Semantic Structures', completed: true },
    { id: 2, title: 'Mastering Flexbox and Responsive Grid Layouts', completed: true },
    { id: 3, title: 'JavaScript DOM Manipulation and Event Listeners', completed: true },
    { id: 4, title: 'State Hooks and Virtual DOM Principles with React', completed: false },
    { id: 5, title: 'Building RESTful APIs with Node.js & Express', completed: false },
    { id: 6, title: 'Designing Relational DB schemas with PostgreSQL', completed: false },
  ]);

  // Code Playground template options
  const codeTemplates = {
    counter: `<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-50 flex flex-col items-center justify-center min-h-[300px]">
  <h1 class="text-2xl font-bold text-slate-800 mb-4">Interactive Counter</h1>
  
  <div class="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
    <button onclick="decrement()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-lg font-bold text-slate-700">-</button>
    <span id="counter" class="text-3xl font-black text-primary px-4">0</span>
    <button onclick="increment()" class="px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg text-lg font-bold text-white">+</button>
  </div>

  <script>
    let count = 0;
    const counterEl = document.getElementById('counter');
    
    function increment() {
      count++;
      counterEl.textContent = count;
    }
    
    function decrement() {
      if (count > 0) {
        count--;
        counterEl.textContent = count;
      }
    }
  </script>
</body>
</html>`,
    banner: `<!DOCTYPE html>
<html>
<head>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gradient-to-tr from-indigo-500 to-purple-600 p-8 min-h-[300px] flex items-center justify-center text-center text-white">
  <div class="max-w-md">
    <span class="px-2.5 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wide">MahaLearn Student Lab</span>
    <h2 class="text-3xl font-black mt-3">Hello, World!</h2>
    <p class="text-sm opacity-90 mt-2 leading-relaxed">This responsive widget was compiled dynamically from inside the MahaLearn student coding portal terminal.</p>
  </div>
</body>
</html>`
  };

  const [activeTemplate, setActiveTemplate] = React.useState<'counter' | 'banner'>('counter');
  const [editorCode, setEditorCode] = React.useState(codeTemplates.counter);
  const [runKey, setRunKey] = React.useState(0);

  // Completed Lessons logic
  const completedCount = lessons.filter(l => l.completed).length;
  const progressPercent = Math.round((completedCount / lessons.length) * 100);

  const toggleLesson = (id: number) => {
    setLessons(prev => prev.map(lesson => {
      if (lesson.id === id) {
        return { ...lesson, completed: !lesson.completed };
      }
      return lesson;
    }));
  };

  const handleRunCode = () => {
    // Re-render sandbox iframe by updating its unique key
    setRunKey(prev => prev + 1);
  };

  const handleTemplateChange = (templateKey: 'counter' | 'banner') => {
    setActiveTemplate(templateKey);
    setEditorCode(codeTemplates[templateKey]);
    setRunKey(prev => prev + 1);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome status board */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full font-extrabold uppercase tracking-wider block w-max">
              Student Control Console
            </span>
            <h3 className="text-2xl font-black text-slate-900">
              Welcome back, <span className="text-primary">{studentName}</span>!
            </h3>
            <p className="text-sm text-slate-500 flex items-center gap-1.5 font-medium">
              <BookOpen className="w-4 h-4 text-slate-400" />
              <span>Enrolled in: <span className="font-bold text-slate-700">{selectedCourse}</span></span>
            </p>
          </div>

          {/* Progress bar info */}
          <div className="w-full md:w-80 space-y-2 shrink-0">
            <div className="flex justify-between items-center text-xs font-bold text-slate-600">
              <span>Cohort Progress</span>
              <span className="text-primary">{progressPercent}% Completed</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 font-semibold uppercase leading-none text-right">
              {completedCount} of {lessons.length} syllabus blocks checked
            </p>
          </div>
        </div>

        {/* Inner layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Lessons Roadmap & Certificate */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Lessons stack */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-primary" />
                  <span>Syllabus Checklist</span>
                </h4>
                <p className="text-[10px] text-slate-400 mt-1">Check completed tasks to dynamically update your progress level.</p>
              </div>

              <div className="space-y-3">
                {lessons.map((lesson) => (
                  <label
                    key={lesson.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      lesson.completed
                        ? 'bg-emerald-50/50 border-emerald-100 text-slate-800'
                        : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={lesson.completed}
                      onChange={() => toggleLesson(lesson.id)}
                      className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary border-slate-300 cursor-pointer"
                    />
                    <div>
                      <span className={`text-xs font-semibold block leading-tight ${
                        lesson.completed ? 'line-through text-slate-400' : ''
                      }`}>
                        {lesson.title}
                      </span>
                      <span className="text-[9px] text-slate-400 font-bold block mt-1">
                        {lesson.completed ? 'Syllabus Verified' : 'Pending Lecture'}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Certificate Widget */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-3xl shadow-lg border border-slate-800 space-y-4">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-amber-300" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-white">Graduation Certificate</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Earn your verifiable career badge by completing 100% of the core syllabus checkpoints.
                </p>
              </div>

              {progressPercent === 100 ? (
                <div className="space-y-3 pt-2">
                  <div className="bg-emerald-500/10 text-emerald-400 p-3 rounded-xl border border-emerald-500/20 text-xs font-semibold flex items-center gap-2">
                    <UserCheck className="w-4 h-4" />
                    <span>Eligible for Certificate!</span>
                  </div>
                  
                  {/* printable layout overlay */}
                  <button
                    onClick={() => {
                      alert(`Verified MahaLearn Certificate has been prepared for ${studentName} for completing ${selectedCourse}! Completion Hash: ML-CERT-${Date.now().toString().slice(-6)}`);
                    }}
                    className="w-full py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow"
                  >
                    <span>Print Verified Certificate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="pt-2">
                  <div className="w-full bg-slate-800 rounded-xl p-3 text-slate-400 text-xs font-bold text-center border border-slate-700">
                    Syllabus Locked ({completedCount}/6 modules)
                  </div>
                  <span className="text-[10px] text-slate-500 text-center block mt-2">
                    Complete all syllabus modules to download the certificate badge.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Code Playground Editor */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
            {/* Playground Toolbar */}
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Code className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Interactive Sandbox Lab</h4>
                  <p className="text-[10px] text-slate-400">Compile real responsive codes in real-time</p>
                </div>
              </div>

              {/* Template choose pills */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleTemplateChange('counter')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTemplate === 'counter'
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Template: Counter
                </button>
                <button
                  onClick={() => handleTemplateChange('banner')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTemplate === 'banner'
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Template: Hero Banner
                </button>
              </div>
            </div>

            {/* Split layout: top Editor, bottom Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 flex-1 min-h-[400px]">
              
              {/* Editor Workspace Column */}
              <div className="border-r border-slate-100 p-4 flex flex-col h-full bg-slate-900 text-slate-100">
                <div className="flex justify-between items-center mb-2.5 pb-2 border-b border-slate-800">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest font-mono">
                    INDEX.HTML (LIVE CODE)
                  </span>
                  <button
                    onClick={handleRunCode}
                    className="px-3 py-1 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-md flex items-center gap-1.5 shadow"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Run code</span>
                  </button>
                </div>
                <textarea
                  value={editorCode}
                  onChange={(e) => setEditorCode(e.target.value)}
                  className="flex-1 w-full bg-transparent font-mono text-xs text-slate-200 resize-none focus:outline-none custom-scrollbar leading-relaxed"
                  spellCheck={false}
                />
              </div>

              {/* Live Sandbox Render Output Column */}
              <div className="p-4 flex flex-col h-full bg-white">
                <div className="flex justify-between items-center mb-2.5 pb-2 border-b border-slate-100">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest font-mono">
                    SANDBOX CONTAINER OUTPUT
                  </span>
                  <button
                    onClick={() => setRunKey(prev => prev + 1)}
                    className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                    title="Refresh Output Sandbox"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex-1 w-full rounded-2xl border border-slate-150 overflow-hidden shadow-inner bg-slate-50">
                  <iframe
                    key={runKey}
                    title="MahaLearn Sandboxed Output Widget"
                    srcDoc={editorCode}
                    className="w-full h-full border-none"
                    sandbox="allow-scripts"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
