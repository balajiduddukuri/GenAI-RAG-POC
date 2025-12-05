import React, { useState } from 'react';
import { QUESTIONS } from './data';
import { ViewState, InterviewQuestion } from './types';
import { generateInterviewAnswer } from './services/geminiService';
import RagVisualizer from './components/RagVisualizer';
import CodingChallenge from './components/CodingChallenge';
import InteractiveRag from './components/InteractiveRag';
import ReactMarkdown from 'react-markdown';
import { 
  Bot, 
  BrainCircuit, 
  Code2, 
  LayoutDashboard, 
  ChevronRight, 
  Sparkles,
  Database,
  PlayCircle
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [selectedQuestion, setSelectedQuestion] = useState<InterviewQuestion | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleQuestionSelect = async (q: InterviewQuestion) => {
    setSelectedQuestion(q);
    setAnswer(null);
    setLoading(true);
    
    // Smooth scroll to top
    window.scrollTo(0, 0);

    const generated = await generateInterviewAnswer(q.question);
    setAnswer(generated);
    setLoading(false);
  };

  const renderSidebar = () => (
    <div className="w-full md:w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-4 flex flex-col fixed md:relative z-10">
      <div className="flex items-center gap-2 mb-8 px-2">
        <div className="bg-blue-600 p-2 rounded-lg">
          <BrainCircuit className="text-white w-6 h-6" />
        </div>
        <div>
            <h1 className="font-bold text-white leading-tight">GenAI Prep</h1>
            <p className="text-xs text-slate-400">Interview Assistant</p>
        </div>
      </div>

      <nav className="space-y-1">
        <button 
            onClick={() => { setView(ViewState.DASHBOARD); setSelectedQuestion(null); }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${view === ViewState.DASHBOARD ? 'bg-blue-900/50 text-blue-200' : 'text-slate-400 hover:bg-slate-800'}`}
        >
          <LayoutDashboard size={18} />
          Questions
        </button>
        <button 
            onClick={() => setView(ViewState.RAG_SIMULATOR)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${view === ViewState.RAG_SIMULATOR ? 'bg-blue-900/50 text-blue-200' : 'text-slate-400 hover:bg-slate-800'}`}
        >
          <Database size={18} />
          RAG Deep Dive
        </button>
        <button 
            onClick={() => setView(ViewState.INTERACTIVE_POC)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${view === ViewState.INTERACTIVE_POC ? 'bg-blue-900/50 text-blue-200' : 'text-slate-400 hover:bg-slate-800'}`}
        >
          <PlayCircle size={18} />
          Nexus Platform POC
        </button>
        <button 
            onClick={() => setView(ViewState.CODING_CHALLENGE)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${view === ViewState.CODING_CHALLENGE ? 'bg-blue-900/50 text-blue-200' : 'text-slate-400 hover:bg-slate-800'}`}
        >
          <Code2 size={18} />
          Coding Challenge
        </button>
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
            <p className="text-xs text-slate-400 mb-2">Powered by</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Sparkles size={14} className="text-purple-400"/> Gemini 2.5
            </div>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="max-w-4xl mx-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Interview Questions</h2>
        <p className="text-slate-400">Select a question to generate a technical, high-level answer.</p>
      </header>

      {selectedQuestion && (
        <div className="mb-8 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-2xl relative">
             <button 
                onClick={() => setSelectedQuestion(null)}
                className="absolute top-4 right-4 text-slate-500 hover:text-white"
             >
                Close
             </button>
             <div className="p-6 border-b border-slate-700 bg-slate-900/50">
                <span className="inline-block px-2 py-1 bg-blue-900/30 text-blue-300 text-xs rounded mb-3 border border-blue-900/50">
                    {selectedQuestion.category}
                </span>
                <h3 className="text-xl font-semibold text-white">{selectedQuestion.question}</h3>
             </div>
             <div className="p-6 min-h-[200px] bg-slate-850">
                {loading ? (
                    <div className="flex flex-col items-center justify-center h-40 gap-4 text-slate-400">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                        <p className="text-sm">Consulting LLM Knowledge Base...</p>
                    </div>
                ) : (
                    <div className="markdown-body text-slate-300">
                        <div className="flex items-center gap-2 mb-4 text-emerald-400">
                            <Bot size={20} />
                            <span className="font-bold">Model Answer</span>
                        </div>
                         {/* We use ReactMarkdown here for safety rendering markdown */}
                        <ReactMarkdown>{answer || ''}</ReactMarkdown>
                    </div>
                )}
             </div>
        </div>
      )}

      <div className="space-y-6">
        {['Intro', 'RAG', 'LLM Principles', 'Coding'].map((cat) => (
            <div key={cat} className="space-y-3">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider pl-1">{cat}</h3>
                {QUESTIONS.filter(q => q.category === cat).map(q => (
                    <button
                        key={q.id}
                        onClick={() => handleQuestionSelect(q)}
                        className={`w-full text-left p-4 rounded-lg border transition-all group relative overflow-hidden
                            ${selectedQuestion?.id === q.id 
                                ? 'bg-blue-900/20 border-blue-500' 
                                : 'bg-slate-800 border-slate-700 hover:border-slate-500 hover:bg-slate-750'
                            }`}
                    >
                        <div className="flex justify-between items-start">
                            <p className="text-slate-200 pr-8 text-sm md:text-base">{q.question}</p>
                            <ChevronRight className={`text-slate-600 transition-transform ${selectedQuestion?.id === q.id ? 'rotate-90 text-blue-400' : 'group-hover:translate-x-1'}`} size={20} />
                        </div>
                    </button>
                ))}
            </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-950 font-sans">
      {renderSidebar()}
      
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {view === ViewState.DASHBOARD && renderDashboard()}
        
        {view === ViewState.RAG_SIMULATOR && (
            <div className="animate-fade-in">
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-white mb-2">RAG Architecture</h2>
                    <p className="text-slate-400">Visualizing the technical concepts behind Vector Search & Indexing.</p>
                </div>
                <RagVisualizer />
                <div className="max-w-3xl mx-auto mt-8 p-6 bg-slate-900 rounded-lg border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-4">Key Interview Takeaways</h3>
                    <ul className="space-y-3 text-slate-300 text-sm">
                        <li className="flex gap-2"><span className="text-blue-500 font-bold">•</span> <strong>ANN vs KNN:</strong> Exact KNN is O(N). Production systems use ANN (Approximate Nearest Neighbors) like HNSW for O(log N) speeds.</li>
                        <li className="flex gap-2"><span className="text-blue-500 font-bold">•</span> <strong>Chunking:</strong> Naive chunking breaks context. Semantic chunking respects sentence/paragraph boundaries.</li>
                        <li className="flex gap-2"><span className="text-blue-500 font-bold">•</span> <strong>Vector Comparison:</strong> Cosine Similarity is standard. It measures the angle between vectors, ignoring magnitude.</li>
                    </ul>
                </div>
            </div>
        )}

        {view === ViewState.INTERACTIVE_POC && (
             <div className="animate-fade-in h-[calc(100vh-4rem)] flex flex-col">
                <div className="flex-1 min-h-0">
                    <InteractiveRag />
                </div>
            </div>
        )}

        {view === ViewState.CODING_CHALLENGE && (
            <div className="animate-fade-in">
                <div className="mb-6 max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-white mb-2">Coding Challenge</h2>
                    <p className="text-slate-400">Browse and solve curated coding interview problems.</p>
                </div>
                <CodingChallenge />
            </div>
        )}
      </main>
    </div>
  );
};

export default App;