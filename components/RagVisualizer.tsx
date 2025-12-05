import React, { useState } from 'react';
import { 
    Database, 
    Search, 
    Cpu, 
    FileText, 
    ArrowRight, 
    Layers, 
    GitMerge, 
    ListFilter, 
    ArrowDownUp, 
    Image as ImageIcon, 
    ScanEye, 
    Split,
    BrainCircuit,
    CheckCircle2,
    MessageSquarePlus,
    FileJson,
    Workflow,
    Bot
} from 'lucide-react';

type Mode = 'standard' | 'advanced' | 'multimodal';

const RagVisualizer: React.FC = () => {
  const [mode, setMode] = useState<Mode>('standard');
  const [step, setStep] = useState(0);

  // --- STANDARD RAG STEPS ---
  const standardSteps = [
    {
      title: "1. Ingestion & Chunking",
      desc: "Documents are split into smaller segments (chunks). Overlap ensures context isn't lost between boundaries.",
      icon: <FileText className="w-6 h-6 text-blue-400" />,
      visual: (
        <div className="flex flex-col gap-4 w-full max-w-sm animate-fade-in">
            <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-800 border border-slate-600 rounded text-[10px] w-24 h-24 overflow-hidden relative shadow-lg">
                    <span className="text-blue-300 font-bold block mb-1 border-b border-blue-500/30 pb-1">Source Doc</span>
                    <div className="text-slate-500 leading-tight">Generative AI models use transformers to predict tokens based on probability...</div>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <span className="text-[9px] text-slate-500 font-mono">Splitter</span>
                    <ArrowRight className="text-blue-500" size={20}/>
                </div>
                <div className="flex flex-col gap-2">
                     <div className="p-2 bg-blue-900/20 border-l-2 border-blue-500 rounded-r text-[9px] text-slate-300 w-40 shadow-sm">
                        <span className="text-blue-400 font-bold">Chunk 1:</span> Generative AI models use transformers...
                    </div>
                    <div className="p-2 bg-blue-900/20 border-l-2 border-blue-500 rounded-r text-[9px] text-slate-300 w-40 shadow-sm relative">
                        <span className="text-blue-400 font-bold">Chunk 2:</span> ...transformers to predict tokens based...
                        <div className="absolute -left-[2px] top-0 h-full w-[2px] bg-blue-500 opacity-50"></div>
                    </div>
                </div>
            </div>
            <div className="text-center text-[10px] text-slate-500 bg-slate-900/50 py-1 rounded">
                Note overlap in Chunk 2 ("transformers")
            </div>
        </div>
      )
    },
    {
      title: "2. Vector Embedding",
      desc: "Chunks are converted into vectors. Semantically similar text (e.g., 'King' & 'Queen') lands close together in vector space.",
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      visual: (
        <div className="space-y-4 font-mono text-[10px] w-full max-w-sm animate-fade-in">
            <div className="flex items-center gap-3 group">
                <div className="w-20 bg-slate-700 p-2 rounded text-center truncate shadow border border-slate-600">"Apple"</div>
                <div className="flex-1 h-[1px] bg-slate-600 relative">
                    <div className="absolute top-1/2 left-0 w-2 h-2 bg-purple-500 rounded-full -translate-y-1/2 animate-ping-slow"></div>
                </div>
                <div className="bg-purple-900/30 border border-purple-500/50 p-2 rounded text-purple-200 w-48 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                    [0.85, 0.12, -0.54...]
                </div>
            </div>
             <div className="flex items-center gap-3 group">
                <div className="w-20 bg-slate-700 p-2 rounded text-center truncate shadow border border-slate-600">"Fruit"</div>
                <div className="flex-1 h-[1px] bg-slate-600"></div>
                <div className="bg-purple-900/30 border border-purple-500/50 p-2 rounded text-purple-200 w-48">
                    [0.82, 0.15, -0.51...]
                </div>
            </div>
             <div className="flex items-center gap-3 opacity-50">
                <div className="w-20 bg-slate-700 p-2 rounded text-center truncate shadow border border-slate-600">"Car"</div>
                <div className="flex-1 h-[1px] bg-slate-600"></div>
                <div className="bg-slate-800 border border-slate-600 p-2 rounded text-slate-400 w-48">
                    [-0.1, 0.99, 0.04...]
                </div>
            </div>
            <div className="text-center text-xs text-purple-300 mt-2 font-sans bg-purple-900/10 py-1 rounded">
                High Cosine Similarity detected between "Apple" and "Fruit"
            </div>
        </div>
      )
    },
    {
      title: "3. Indexing (HNSW)",
      desc: "Vectors are stored in a Hierarchical Navigable Small World (HNSW) graph for O(log N) retrieval speed.",
      icon: <Database className="w-6 h-6 text-green-400" />,
      visual: (
        <div className="relative h-40 w-full bg-slate-900 rounded-lg border border-slate-700 p-2 flex items-center justify-center overflow-hidden shadow-inner">
             {/* Background Graph Layer */}
             <div className="absolute inset-0 opacity-20">
                <svg width="100%" height="100%">
                    <defs>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                            <circle cx="1" cy="1" r="1" fill="#4ade80" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
             </div>

             {/* Graph Nodes */}
             <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.8)] z-20 border-2 border-slate-900"></div>
             
             {/* Layer 1 */}
             <div className="absolute top-16 left-1/3 w-3 h-3 bg-green-600 rounded-full z-10 border border-slate-900"></div>
             <div className="absolute top-16 right-1/3 w-3 h-3 bg-green-600 rounded-full z-10 border border-slate-900"></div>
             
             {/* Layer 0 (Dense) */}
             <div className="absolute bottom-6 left-1/4 w-2 h-2 bg-green-700 rounded-full z-10 opacity-70"></div>
             <div className="absolute bottom-6 right-1/4 w-2 h-2 bg-green-700 rounded-full z-10 opacity-70"></div>
             <div className="absolute bottom-10 left-1/2 w-2 h-2 bg-green-700 rounded-full z-10 opacity-70"></div>

             {/* Connections */}
             <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60">
                 {/* Entry to Layer 1 */}
                 <line x1="50%" y1="18%" x2="33%" y2="45%" stroke="#4ade80" strokeWidth="1.5" strokeDasharray="4 2"/>
                 <line x1="50%" y1="18%" x2="66%" y2="45%" stroke="#4ade80" strokeWidth="1.5" strokeDasharray="4 2"/>
                 
                 {/* Layer 1 to Layer 0 */}
                 <line x1="33%" y1="45%" x2="25%" y2="75%" stroke="#22c55e" strokeWidth="1" />
                 <line x1="66%" y1="45%" x2="75%" y2="75%" stroke="#22c55e" strokeWidth="1" />
                 <line x1="33%" y1="45%" x2="50%" y2="70%" stroke="#22c55e" strokeWidth="1" />
             </svg>
             <div className="absolute top-2 right-2 px-2 py-1 bg-black/40 rounded text-[9px] text-green-400 font-mono backdrop-blur-sm border border-green-500/20">
                Entry Point -> Layer 1 -> Layer 0
             </div>
        </div>
      )
    },
    {
        title: "4. Generation (Augmentation)",
        desc: "The 'R' is combined with the 'G'. We inject the retrieved context into the System Prompt to ground the LLM's answer.",
        icon: <BrainCircuit className="w-6 h-6 text-orange-400" />,
        visual: (
             <div className="flex flex-col gap-2 w-full max-w-sm animate-fade-in">
                {/* The Prompt Construction View */}
                <div className="bg-slate-800 rounded-lg border border-slate-600 overflow-hidden shadow-xl">
                    <div className="bg-slate-700 px-3 py-1.5 text-[10px] text-slate-300 font-bold flex justify-between">
                        <span>LLM Prompt Window</span>
                        <span className="text-orange-400">Token Limit Check: OK</span>
                    </div>
                    <div className="p-3 space-y-2 font-mono text-[9px]">
                        <div className="text-slate-400">
                            <span className="text-pink-400">SYSTEM:</span> You are a helpful assistant. Answer using ONLY the context below.
                        </div>
                        <div className="bg-emerald-900/20 border border-emerald-500/30 p-2 rounded text-emerald-200">
                            <span className="text-emerald-500 font-bold block mb-1">CONTEXT (Retrieved):</span>
                            1. RAG combines retrieval with generation...<br/>
                            2. Vector DBs use HNSW...
                        </div>
                        <div className="text-white">
                            <span className="text-blue-400">USER:</span> How does RAG work?
                        </div>
                    </div>
                </div>

                <div className="flex justify-center items-center -my-2 z-10">
                    <div className="bg-slate-900 p-1 rounded-full border border-slate-700">
                        <ArrowRight className="text-slate-500 rotate-90" size={16}/>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-orange-900/40 to-blue-900/40 border border-orange-500/30 p-3 rounded-lg text-xs text-orange-100 flex items-start gap-3 shadow-lg">
                    <Bot className="text-orange-400 shrink-0" size={16} />
                    <span className="leading-relaxed">
                        Based on the context, RAG works by combining a retrieval system (Vector DB) with a generative model...
                    </span>
                </div>
            </div>
        )
    }
  ];

  // --- ADVANCED RAG STEPS ---
  const advancedSteps = [
    {
        title: "1. Query Translation",
        desc: "The raw user query is vague. We use an LLM to decompose it into multiple specific sub-queries to improve coverage.",
        icon: <Workflow className="w-6 h-6 text-pink-400" />,
        visual: (
            <div className="w-full max-w-sm flex flex-col items-center gap-3">
                <div className="bg-slate-800 px-3 py-2 rounded-full border border-slate-600 text-[10px] text-white shadow-sm">
                    User: "Compare Q3 revenue for 2023 vs 2024"
                </div>
                
                <div className="h-6 w-[2px] bg-slate-600"></div>
                
                <div className="bg-pink-900/20 border border-pink-500/40 px-3 py-2 rounded text-[10px] text-pink-200 text-center shadow-lg w-full">
                    <span className="font-bold block mb-1 text-pink-400 text-xs">LLM Query Decomposition</span>
                    <div className="grid grid-cols-1 gap-2 mt-2">
                        <div className="bg-slate-900 p-1.5 rounded border border-slate-700 text-left">1. "Q3 2023 revenue report"</div>
                        <div className="bg-slate-900 p-1.5 rounded border border-slate-700 text-left">2. "Q3 2024 revenue report"</div>
                        <div className="bg-slate-900 p-1.5 rounded border border-slate-700 text-left">3. "Revenue analysis 2023 2024"</div>
                    </div>
                </div>
                
                <div className="flex gap-4 w-full justify-center">
                    <div className="w-[2px] h-4 bg-slate-600"></div>
                    <div className="w-[2px] h-4 bg-slate-600"></div>
                    <div className="w-[2px] h-4 bg-slate-600"></div>
                </div>
                <div className="text-[9px] text-slate-500 bg-slate-900 px-2 py-1 rounded">
                    Parallel Vector Searches Executed
                </div>
            </div>
        )
    },
    {
        title: "2. Hybrid Search",
        desc: "Combines Sparse (Keyword/BM25) and Dense (Vector) search. Captures specific part numbers (keywords) AND conceptual meaning.",
        icon: <GitMerge className="w-6 h-6 text-cyan-400" />,
        visual: (
            <div className="w-full max-w-sm flex flex-col gap-2">
                <div className="flex gap-4">
                    <div className="flex-1 bg-slate-800 p-3 rounded-lg border border-slate-700 relative overflow-hidden">
                        <div className="text-[9px] text-cyan-400 font-bold uppercase tracking-wider mb-2">Keyword (BM25)</div>
                        <div className="h-2 bg-slate-700 rounded-full mb-1"><div className="w-[90%] bg-cyan-600 h-full rounded-full"></div></div>
                        <div className="text-[9px] text-slate-300 truncate">Matches "Error-503"</div>
                    </div>
                    <div className="flex-1 bg-slate-800 p-3 rounded-lg border border-slate-700 relative overflow-hidden">
                        <div className="text-[9px] text-purple-400 font-bold uppercase tracking-wider mb-2">Vector (Dense)</div>
                        <div className="h-2 bg-slate-700 rounded-full mb-1"><div className="w-[60%] bg-purple-600 h-full rounded-full"></div></div>
                        <div className="text-[9px] text-slate-300 truncate">Matches "Server Crash"</div>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-2 text-[10px] text-cyan-200 bg-cyan-900/20 py-1 rounded border border-cyan-500/20">
                    <GitMerge size={14} className="rotate-180"/>
                    Reciprocal Rank Fusion (RRF) Algo
                </div>
                <div className="bg-slate-800 border-l-4 border-cyan-500 p-2 rounded text-[10px] text-slate-300 shadow-lg">
                    <strong>Final Result:</strong> "Server log for Error-503 crash..." (Best of both worlds)
                </div>
            </div>
        )
    },
    {
        title: "3. Metadata Filtering",
        desc: "Filters search space BEFORE vector search using explicit attributes (Year, Author, Access Level). Reduces noise.",
        icon: <ListFilter className="w-6 h-6 text-yellow-400" />,
        visual: (
            <div className="w-full max-w-sm bg-slate-800 p-4 rounded-lg border border-slate-700 relative overflow-hidden shadow-lg">
                <div className="flex justify-between items-center mb-3 border-b border-slate-600 pb-2">
                    <span className="text-[10px] text-slate-400">Query: "2024 Strategic Plan"</span>
                    <span className="text-[9px] bg-yellow-900/30 text-yellow-300 px-2 py-0.5 rounded-full border border-yellow-500/30 font-mono">
                        filter: {'{ year: 2024 }'}
                    </span>
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] text-slate-500 line-through opacity-40 bg-slate-900/50 p-1 rounded">
                        <span>Doc A (2023 Strategy)</span> <span>Sim: 0.95</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-white bg-green-900/30 px-2 py-1 rounded border border-green-500/50 shadow-sm transform scale-105">
                        <div className="flex items-center gap-1">
                            <CheckCircle2 size={10} className="text-green-400"/>
                            <span>Doc B (2024 Strategy)</span>
                        </div>
                        <span>Sim: 0.91</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 line-through opacity-40 bg-slate-900/50 p-1 rounded">
                        <span>Doc C (2022 Strategy)</span> <span>Sim: 0.89</span>
                    </div>
                </div>
                <div className="mt-2 text-[9px] text-yellow-500/80 text-center italic">
                    *High similarity docs rejected due to filter mismatch
                </div>
            </div>
        )
    },
    {
        title: "4. Reranking",
        desc: "A powerful Cross-Encoder model reads the top 50 results deeply and re-scores them. It's slower but much more accurate.",
        icon: <ArrowDownUp className="w-6 h-6 text-red-400" />,
        visual: (
            <div className="w-full max-w-sm flex gap-2 items-center">
                 <div className="flex-1 space-y-1 opacity-70">
                    <div className="text-[8px] text-center text-slate-500 mb-1 font-bold">Bi-Encoder (Fast)</div>
                    <div className="bg-slate-700 p-1.5 rounded text-[9px]">1. Doc A (Fast)</div>
                    <div className="bg-slate-700 p-1.5 rounded text-[9px]">2. Doc B (Vague)</div>
                    <div className="bg-slate-700 p-1.5 rounded text-[9px]">3. Doc C (Best)</div>
                 </div>
                 
                 <div className="flex flex-col items-center gap-1 z-10">
                    <div className="h-[1px] w-4 bg-slate-500"></div>
                    <div className="p-2 bg-gradient-to-br from-red-900 to-slate-900 border border-red-500/50 rounded-lg text-[8px] text-red-300 shadow-[0_0_10px_rgba(239,68,68,0.3)] text-center">
                        <ScanEye size={12} className="mx-auto mb-1"/>
                        Cross<br/>Encoder
                    </div>
                    <div className="h-[1px] w-4 bg-slate-500"></div>
                 </div>

                 <div className="flex-1 space-y-2">
                    <div className="text-[8px] text-center text-red-300 mb-1 font-bold">Re-Ranked Order</div>
                    <div className="bg-green-900/20 border border-green-500/40 p-2 rounded text-[9px] text-white shadow-md transform scale-105">
                        <span className="font-bold">1. Doc C (Best)</span>
                        <div className="h-1 bg-green-500/30 rounded-full mt-1 w-full"><div className="w-[95%] bg-green-500 h-full rounded-full"></div></div>
                    </div>
                    <div className="bg-slate-700 p-1.5 rounded text-[9px] opacity-60">2. Doc A (Fast)</div>
                 </div>
            </div>
        )
    }
  ];

  // --- MULTIMODAL RAG STEPS ---
  const multimodalSteps = [
      {
      title: "1. Extraction & Separation",
      desc: "Documents (PDF/PPT) are parsed. Text is separated from visual elements like Charts and Tables.",
      icon: <Split className="w-6 h-6 text-pink-400" />,
      visual: (
        <div className="flex flex-col items-center gap-4 w-full max-w-sm animate-fade-in">
            <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-16 bg-white/5 border border-white/20 rounded flex flex-col items-center justify-center shadow-lg">
                    <FileJson size={16} className="text-slate-400 mb-1"/>
                    <span className="text-[8px]">PDF Source</span>
                </div>
                
                <div className="flex flex-col gap-1">
                    <span className="w-1 h-1 bg-slate-500 rounded-full"></span>
                    <span className="w-1 h-1 bg-slate-500 rounded-full"></span>
                    <span className="w-1 h-1 bg-slate-500 rounded-full"></span>
                </div>

                <div className="flex flex-col gap-3">
                    <div className="p-2 bg-blue-900/20 border border-blue-500/30 rounded flex items-center gap-2 w-32 shadow-sm">
                        <FileText size={14} className="text-blue-400"/>
                        <span className="text-[9px] text-blue-200">Text Extraction</span>
                    </div>
                    <div className="p-2 bg-pink-900/20 border border-pink-500/30 rounded flex items-center gap-2 w-32 shadow-sm">
                        <ImageIcon size={14} className="text-pink-400"/>
                        <span className="text-[9px] text-pink-200">Image Cropping</span>
                    </div>
                </div>
            </div>
        </div>
      )
    },
    {
      title: "2. Visual Understanding (VLM)",
      desc: "Images & Graphs are passed to a Vision Model (e.g., Gemini Pro Vision) to generate dense text captions.",
      icon: <ScanEye className="w-6 h-6 text-indigo-400" />,
      visual: (
        <div className="flex items-center gap-3 w-full max-w-sm bg-slate-900/80 p-4 rounded-xl border border-slate-700 shadow-xl">
             <div className="w-20 h-16 bg-slate-800 border border-slate-600 flex items-center justify-center shrink-0 rounded-lg">
                {/* Simulated Bar Chart */}
                <div className="flex items-end gap-1 h-10 px-1">
                    <div className="w-3 h-5 bg-indigo-500 rounded-t-sm"></div>
                    <div className="w-3 h-8 bg-indigo-400 rounded-t-sm"></div>
                    <div className="w-3 h-10 bg-indigo-300 rounded-t-sm"></div>
                </div>
             </div>
             
             <ArrowRight size={20} className="text-indigo-500 animate-pulse"/>
             
             <div className="flex-1 text-[9px] text-slate-300 font-mono bg-black/40 p-2 rounded border border-indigo-500/20 leading-tight">
                <span className="text-indigo-400 font-bold block mb-1">Generated Caption:</span>
                "Bar chart showing Q3 Revenue increased by 45% compared to Q2. Trend is positive."
             </div>
        </div>
      )
    },
    {
        title: "3. Unified Retrieval",
        desc: "The query matches the *description* in the vector store. The system then retrieves the *original image* for the UI.",
        icon: <Search className="w-6 h-6 text-yellow-400" />,
        visual: (
            <div className="w-full max-w-sm bg-slate-800 p-3 rounded-xl border border-slate-600 shadow-xl">
                <div className="flex items-start gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">Q</div>
                    <div className="text-[10px] text-white bg-blue-900/40 px-3 py-1.5 rounded-br-xl rounded-tr-xl rounded-bl-xl border border-blue-500/20">
                        Show me the growth chart from the report.
                    </div>
                </div>
                <div className="flex items-start gap-2 justify-end">
                    <div className="flex flex-col gap-2 items-end max-w-[85%]">
                        <div className="text-[10px] text-slate-300 bg-slate-700 px-3 py-2 rounded-tl-xl rounded-tr-xl rounded-bl-xl">
                            Here is the growth chart from the Q3 report:
                        </div>
                        <div className="w-32 h-20 bg-slate-900 border border-slate-500 flex items-center justify-center rounded-lg relative overflow-hidden group">
                             <div className="absolute inset-0 bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <ScanEye size={12} className="text-white"/>
                             </div>
                             <div className="flex items-end gap-1 h-12">
                                <div className="w-2 h-6 bg-indigo-500 rounded-t-sm"></div>
                                <div className="w-2 h-9 bg-indigo-400 rounded-t-sm"></div>
                                <div className="w-2 h-12 bg-indigo-300 rounded-t-sm"></div>
                            </div>
                        </div>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">AI</div>
                </div>
            </div>
        )
    }
  ];

  const getSteps = () => {
      switch(mode) {
          case 'advanced': return advancedSteps;
          case 'multimodal': return multimodalSteps;
          default: return standardSteps;
      }
  };

  const currentSteps = getSteps();

  return (
    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 shadow-2xl max-w-4xl mx-auto my-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-slate-800 pb-6">
        <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Layers className="text-blue-500" size={28}/> 
                RAG Architecture Explorer
            </h2>
            <p className="text-xs text-slate-400 mt-2 max-w-md">
                Interactive visualization of Retrieval-Augmented Generation flows. 
                Switch modes to explore advanced optimization techniques.
            </p>
        </div>
        
        {/* View Toggle */}
        <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-800 shadow-inner">
            <button 
                onClick={() => { setMode('standard'); setStep(0); }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'standard' ? 'bg-blue-600 text-white shadow-lg ring-1 ring-blue-400' : 'text-slate-400 hover:text-white'}`}
            >
                Standard
            </button>
            <button 
                onClick={() => { setMode('advanced'); setStep(0); }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'advanced' ? 'bg-purple-600 text-white shadow-lg ring-1 ring-purple-400' : 'text-slate-400 hover:text-white'}`}
            >
                Advanced
            </button>
            <button 
                onClick={() => { setMode('multimodal'); setStep(0); }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${mode === 'multimodal' ? 'bg-pink-600 text-white shadow-lg ring-1 ring-pink-400' : 'text-slate-400 hover:text-white'}`}
            >
                Multimodal
            </button>
        </div>
      </div>
      
      {/* Navigation Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {currentSteps.map((s, idx) => (
           <button
             key={idx}
             onClick={() => setStep(idx)}
             className={`p-4 rounded-xl border transition-all text-left flex flex-col gap-2 relative overflow-hidden group shadow-sm
               ${step === idx 
                 ? `bg-slate-800 ring-2 ${mode === 'standard' ? 'border-blue-500 ring-blue-500/50' : mode === 'advanced' ? 'border-purple-500 ring-purple-500/50' : 'border-pink-500 ring-pink-500/50'}`
                 : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800 hover:border-slate-600'
               }`}
           >
             <div className="flex justify-between items-start w-full z-10">
                <span className={`font-bold text-xs ${step === idx ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                    {s.title.split('.')[1]}
                </span>
             </div>
             {step === idx && (
                 <div className={`absolute bottom-0 left-0 h-1 w-full ${mode === 'standard' ? 'bg-blue-500' : mode === 'advanced' ? 'bg-purple-500' : 'bg-pink-500'}`}></div>
             )}
           </button> 
        ))}
      </div>

      {/* Detail View */}
      <div className="bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-800 min-h-[360px] flex flex-col relative overflow-hidden animate-fade-in shadow-inner">
        <div className={`absolute -top-32 -right-32 w-80 h-80 blur-[100px] opacity-20 rounded-full pointer-events-none ${mode === 'standard' ? 'bg-blue-600' : mode === 'advanced' ? 'bg-purple-600' : 'bg-pink-600'}`}></div>

        <div className="flex items-center gap-4 mb-4 z-10">
            <div className={`p-3 rounded-xl shadow-lg ${mode === 'standard' ? 'bg-blue-900/20 text-blue-400 border border-blue-500/30' : mode === 'advanced' ? 'bg-purple-900/20 text-purple-400 border border-purple-500/30' : 'bg-pink-900/20 text-pink-400 border border-pink-500/30'}`}>
                {currentSteps[step].icon}
            </div>
            <div>
                <h3 className={`text-xl font-bold ${mode === 'standard' ? 'text-blue-100' : mode === 'advanced' ? 'text-purple-100' : 'text-pink-100'}`}>
                    {currentSteps[step].title}
                </h3>
                <div className="h-1 w-12 bg-slate-700 rounded-full mt-2">
                    <div className={`h-full rounded-full w-1/2 ${mode === 'standard' ? 'bg-blue-500' : mode === 'advanced' ? 'bg-purple-500' : 'bg-pink-500'}`}></div>
                </div>
            </div>
        </div>
        
        <p className="text-slate-400 mb-8 text-sm leading-relaxed max-w-2xl z-10 border-l-2 border-slate-700 pl-4">
            {currentSteps[step].desc}
        </p>
        
        <div className="flex-1 flex justify-center items-center bg-slate-900/50 p-8 rounded-xl border border-dashed border-slate-700/50 w-full relative z-10 backdrop-blur-sm">
            <div className="absolute top-3 right-3 text-[9px] text-slate-500 uppercase tracking-widest font-bold border border-slate-700 px-2 py-1 rounded">
                Live Simulation
            </div>
            {currentSteps[step].visual}
        </div>
      </div>
    </div>
  );
};

export default RagVisualizer;