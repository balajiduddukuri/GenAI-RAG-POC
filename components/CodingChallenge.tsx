
import React, { useState, useMemo } from 'react';
import { solveCodingChallenge } from '../services/geminiService';
import { CODING_PROBLEMS } from '../codingData';
import { CodingProblem } from '../types';
import { Code, Play, Terminal, ChevronLeft, ChevronRight, Search, Filter, ArrowLeft, CheckCircle2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ITEMS_PER_PAGE = 10;

const CodingChallenge: React.FC = () => {
  // Navigation State
  const [selectedProblem, setSelectedProblem] = useState<CodingProblem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  
  // Solution State
  const [solution, setSolution] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Filter Logic
  const filteredProblems = useMemo(() => {
    return CODING_PROBLEMS.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             p.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
        return matchesSearch && matchesDiff;
    });
  }, [searchTerm, difficultyFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProblems.length / ITEMS_PER_PAGE);
  const currentProblems = filteredProblems.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (newPage: number) => {
      if (newPage > 0 && newPage <= totalPages) {
          setCurrentPage(newPage);
          window.scrollTo(0, 0);
      }
  };

  const handleSelectProblem = (problem: CodingProblem) => {
      setSelectedProblem(problem);
      setSolution(null);
      window.scrollTo(0, 0);
  };

  const handleBackToList = () => {
      setSelectedProblem(null);
      setSolution(null);
  };

  const handleSolve = async () => {
    if (!selectedProblem) return;
    setLoading(true);
    const result = await solveCodingChallenge(selectedProblem);
    setSolution(result);
    setLoading(false);
  };

  const getDifficultyColor = (diff: string) => {
      switch(diff) {
          case 'Easy': return 'text-emerald-400 bg-emerald-900/30 border-emerald-500/30';
          case 'Medium': return 'text-yellow-400 bg-yellow-900/30 border-yellow-500/30';
          case 'Hard': return 'text-red-400 bg-red-900/30 border-red-500/30';
          default: return 'text-slate-400';
      }
  };

  // --- View: Problem List ---
  if (!selectedProblem) {
      return (
          <div className="max-w-5xl mx-auto p-4 animate-fade-in">
              <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <Code className="text-emerald-400" />
                        Python Coding Challenges
                    </h2>
                    <p className="text-slate-400">Browse {CODING_PROBLEMS.length} curated interview problems.</p>
                  </div>
              </div>

              {/* Filters */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 mb-6 flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                      <input 
                        type="text" 
                        placeholder="Search by title or category..." 
                        value={searchTerm}
                        onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                  </div>
                  <div className="flex items-center gap-2">
                      <Filter className="text-slate-500" size={18} />
                      <select 
                        value={difficultyFilter}
                        onChange={(e) => { setDifficultyFilter(e.target.value as any); setCurrentPage(1); }}
                        className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      >
                          <option value="All">All Difficulty</option>
                          <option value="Easy">Easy</option>
                          <option value="Medium">Medium</option>
                          <option value="Hard">Hard</option>
                      </select>
                  </div>
              </div>

              {/* List */}
              <div className="grid grid-cols-1 gap-3 mb-8">
                  {currentProblems.map((problem) => (
                      <button 
                        key={problem.id}
                        onClick={() => handleSelectProblem(problem)}
                        className="bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-emerald-500/50 p-4 rounded-xl text-left transition-all group flex justify-between items-center"
                      >
                          <div>
                              <div className="flex items-center gap-3 mb-1">
                                  <span className="font-bold text-white text-lg group-hover:text-emerald-300 transition-colors">{problem.title}</span>
                                  <span className={`text-xs px-2 py-0.5 rounded border ${getDifficultyColor(problem.difficulty)}`}>
                                      {problem.difficulty}
                                  </span>
                              </div>
                              <span className="text-xs text-slate-500 uppercase tracking-wider">{problem.category}</span>
                          </div>
                          <ChevronRight className="text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                      </button>
                  ))}
                  {currentProblems.length === 0 && (
                      <div className="text-center py-12 text-slate-500">
                          No problems found matching your filters.
                      </div>
                  )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-4">
                      <button 
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
                      >
                          <ChevronLeft size={20} />
                      </button>
                      <span className="text-slate-400 font-mono text-sm">
                          Page <span className="text-white font-bold">{currentPage}</span> of {totalPages}
                      </span>
                      <button 
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors"
                      >
                          <ChevronRight size={20} />
                      </button>
                  </div>
              )}
          </div>
      );
  }

  // --- View: Problem Detail (Solver) ---
  return (
    <div className="max-w-4xl mx-auto p-4 animate-fade-in">
        <button 
            onClick={handleBackToList}
            className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
        >
            <ArrowLeft size={18} /> Back to List
        </button>

      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg mb-6">
        <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Code className="text-emerald-400" />
                {selectedProblem.title}
            </h2>
            <span className={`text-xs px-2 py-1 rounded border font-bold ${getDifficultyColor(selectedProblem.difficulty)}`}>
                {selectedProblem.difficulty}
            </span>
        </div>
        
        <div className="bg-slate-900 p-6 rounded-lg font-mono text-sm text-slate-300 mb-6 border-l-4 border-emerald-500">
          <h3 className="text-slate-500 uppercase text-xs font-bold mb-2 tracking-widest">Problem Description</h3>
          <p className="leading-relaxed">{selectedProblem.description}</p>
        </div>

        <button
          onClick={handleSolve}
          disabled={loading}
          className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-bold transition-all ${
            loading 
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20'
          }`}
        >
          {loading ? (
            <>Generating Solution (Thinking)...</>
          ) : (
            <>
              <Play size={18} fill="currentColor" />
              Generate Python Solution
            </>
          )}
        </button>
      </div>

      {solution && (
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg animate-fade-in">
          <div className="flex items-center gap-2 mb-4 text-slate-300 border-b border-slate-700 pb-2">
            <Terminal size={18} className="text-emerald-400" />
            <span className="font-semibold text-white">AI Generated Analysis & Code</span>
          </div>
          <div className="markdown-body text-slate-300">
             <ReactMarkdown>{solution}</ReactMarkdown>
          </div>
          <div className="mt-6 flex justify-end">
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-900/50">
                  <CheckCircle2 size={12} />
                  Complexity Analysis Included
              </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodingChallenge;
