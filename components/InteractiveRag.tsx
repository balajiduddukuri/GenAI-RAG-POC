
import React, { useState, useRef, useEffect } from 'react';
import { performPlatformQuery } from '../services/geminiService';
import { KnowledgeDocument, ChatMessage } from '../types';
import { 
    Database, 
    Search, 
    FileText, 
    Send, 
    Cpu, 
    Plus, 
    Bot,
    MessageSquare,
    Zap,
    Briefcase,
    Shield,
    Trash2,
    Settings,
    FileCheck,
    Upload,
    Target,
    BarChart,
    Award,
    ExternalLink,
    Copy,
    Check,
    Image as ImageIcon,
    ScanEye,
    Palette,
    Layout,
    Type,
    Eye,
    MousePointer2,
    Filter,
    FileJson,
    Code,
    CheckCircle
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

// --- Default Data ---
const DEFAULT_DOCS: KnowledgeDocument[] = [
    {
        id: 'doc-1',
        title: 'Remote Work Policy 2024',
        category: 'HR',
        lastUpdated: '2024-01-15',
        content: 'Employees are permitted to work remotely up to 3 days per week (Tue-Thu). Mondays and Fridays are core in-office days for collaboration. Requests for full remote work must be approved by a Director level.'
    },
    {
        id: 'doc-2',
        title: 'IT Security Guidelines',
        category: 'IT',
        lastUpdated: '2023-11-20',
        content: 'Passwords must be rotated every 90 days. Multi-Factor Authentication (MFA) is mandatory for all VPN access. Do not plug unknown USB drives into company hardware. Report phishing to security@nexus.com immediately.'
    },
    {
        id: 'doc-3',
        title: 'Project Orion Specs',
        category: 'Project',
        lastUpdated: '2024-02-10',
        content: 'Project Orion is the new Vector Database implementation. It uses HNSW indexing. The target latency is <50ms. The lead engineer is Sarah Connor. Go-live date is Q3 2024.'
    },
    {
        id: 'doc-4',
        title: 'Expense Reimbursement',
        category: 'HR',
        lastUpdated: '2023-12-01',
        content: 'Travel expenses under $50 do not require receipts. Meals are capped at $75/day. Use the "Expensify" portal for all submissions. Approvals take 3-5 business days.'
    },
    // --- Multimodal Images ---
    {
        id: 'doc-img-1',
        title: 'Q3 Financial Performance',
        category: 'General', // Updated to match union type in types.ts if needed, or keep specific
        lastUpdated: '2023-10-15',
        // In a real app, 'type' would be explicit, here we infer or add if type definition allows. 
        // Assuming KnowledgeDocument allows optional imageUrl or we use content for Text RAG on images.
        content: 'Bar chart showing Q3 Financial Performance. Revenue increased by 22% month-over-month. October peaked at $1.2M. The growth trend is positive across all regions.'
    },
    {
        id: 'doc-img-2',
        title: 'System Architecture Diagram',
        category: 'IT',
        lastUpdated: '2024-01-05',
        content: 'High-level system architecture diagram. Shows the connection between the Frontend Client, API Gateway, Auth Service, and the ChromaDB Vector Store. Data flow indicates a RAG pipeline implementation.'
    },
    // --- Vibe Coding Knowledge Source ---
    {
        id: 'doc-vibe-1',
        title: 'Vibe Coding: UI Optimization Guidelines',
        category: 'IT',
        lastUpdated: '2024-05-20',
        content: `Core Objective: Build an AI engine that analyzes UI/UX.
        
        1. Layout Rules:
        - CTA below the fold -> Move to top section.
        - Misaligned elements -> Snap to 8px grid.
        
        2. Typography:
        - Paragraph density > 18 words/line -> Increase line-height by 12%.
        - Poor hierarchy -> Apply H1-H6 scale.
        
        3. Accessibility (WCAG 2.2):
        - Contrast ratio < 4.5:1 -> Adjust colors.
        - Color-blind unsafe -> Auto-generate accessible palette.
        
        4. Flow Optimization:
        - >5 clicks to payment -> Merge steps.
        
        5. Smart Filters:
        - >200 items -> Auto-enable pagination and category filters.`
    }
];

const SUGGESTED_ACTIONS = [
    { label: "Draft Project Update", prompt: "Draft a brief email update for Project Orion based on the specs.", icon: <FileText size={14}/> },
    { label: "Check Accessibility Rules", prompt: "What are the accessibility rules for contrast ratio in Vibe Coding?", icon: <Eye size={14}/> },
    { label: "Check Work from Home", prompt: "Can I work from home on Fridays?", icon: <Briefcase size={14}/> }
];

const InteractiveRag: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'chat' | 'knowledge' | 'workflows' | 'bidManager' | 'vibeCoding'>('chat');
    const [documents, setDocuments] = useState<KnowledgeDocument[]>(DEFAULT_DOCS);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
        { 
            id: 'init', 
            role: 'assistant', 
            content: 'Hello! I am Nexus, your AI workplace assistant. I have access to Company Policies, Project Specs, and the **Vibe Coding UI Guidelines**. How can I help?', 
            timestamp: new Date() 
        }
    ]);
    const [input, setInput] = useState('');
    const [isThinking, setIsThinking] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Bid Manager Sub-state
    const [bidManagerView, setBidManagerView] = useState<'overview' | 'jd'>('overview');
    const [copied, setCopied] = useState(false);

    // Auto-scroll chat
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [chatHistory, isThinking]);

    const handleSendMessage = async (text: string = input) => {
        if (!text.trim()) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: text,
            timestamp: new Date()
        };

        setChatHistory(prev => [...prev, userMsg]);
        setInput('');
        setIsThinking(true);
        setActiveTab('chat'); // Switch to chat if triggering from elsewhere

        // Build history string for context
        const historyStr = chatHistory.slice(-5).map(m => `${m.role.toUpperCase()}: ${m.content}`).join('\n');

        const { answer, sources } = await performPlatformQuery(documents, text, historyStr);

        const aiMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: answer,
            timestamp: new Date(),
            sources: sources
        };

        setChatHistory(prev => [...prev, aiMsg]);
        setIsThinking(false);
    };

    const handleDeleteDoc = (id: string) => {
        setDocuments(docs => docs.filter(d => d.id !== id));
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target?.result as string;
            const newDoc: KnowledgeDocument = {
                id: `doc-${Date.now()}`,
                title: file.name,
                category: 'General',
                content: text,
                lastUpdated: new Date().toISOString().split('T')[0]
            };
            setDocuments(prev => [...prev, newDoc]);
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    const handleUpdateDoc = (id: string, field: keyof KnowledgeDocument, value: string) => {
        setDocuments(docs => docs.map(d => d.id === id ? { ...d, [field]: value } : d));
    };

    const handleCopyJD = () => {
        const jdText = document.getElementById('generated-jd')?.innerText;
        if (jdText) {
            navigator.clipboard.writeText(jdText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    // ... Render functions ...
    const renderChat = () => (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
                {chatHistory.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-600' : 'bg-emerald-600'}`}>
                                {msg.role === 'user' ? <span className="text-xs font-bold text-white">ME</span> : <Bot size={18} className="text-white"/>}
                            </div>
                            <div className={`space-y-2`}>
                                <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'}`}>
                                    <div className="markdown-body text-sm">
                                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                                    </div>
                                </div>
                                {msg.sources && msg.sources.length > 0 && (
                                    <div className="flex gap-2 flex-wrap">
                                        {msg.sources.map(srcId => {
                                            const doc = documents.find(d => d.id === srcId);
                                            return doc ? (
                                                <span key={srcId} className="text-[10px] bg-slate-800 border border-emerald-500/30 text-emerald-400 px-2 py-1 rounded-full flex items-center gap-1">
                                                    <FileCheck size={10} />
                                                    Used: {doc.title}
                                                </span>
                                            ) : null;
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {isThinking && (
                    <div className="flex justify-start">
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 animate-pulse">
                                <Bot size={18} className="text-white"/>
                            </div>
                            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl rounded-tl-none">
                                <div className="flex gap-1 items-center h-5">
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="p-4 bg-slate-900 border-t border-slate-800">
                {chatHistory.length < 3 && (
                    <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
                        {SUGGESTED_ACTIONS.map((action, i) => (
                            <button 
                                key={i}
                                onClick={() => handleSendMessage(action.prompt)}
                                className="whitespace-nowrap flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-full text-xs text-blue-300 transition-colors"
                            >
                                {action.icon}
                                {action.label}
                            </button>
                        ))}
                    </div>
                )}
                <div className="relative max-w-4xl mx-auto">
                    <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Search Vibe Coding rules, HR policies, or trigger workflows..."
                        className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-xl pl-4 pr-12 py-4 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-lg"
                    />
                    <button 
                        onClick={() => handleSendMessage()}
                        disabled={!input.trim() || isThinking}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg disabled:opacity-50 disabled:bg-slate-700 transition-all"
                    >
                        <Send size={18} />
                    </button>
                </div>
                <p className="text-center text-slate-500 text-[10px] mt-2">Nexus AI Platform • POC Environment • Gemini 2.5 Flash</p>
            </div>
        </div>
    );

    const renderKnowledge = () => (
        <div className="p-6 h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Knowledge Hub</h2>
                    <p className="text-slate-400 text-sm">Manage documents, including Vibe Coding Specs and Company Policies.</p>
                </div>
                <div>
                    <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        className="hidden"
                        accept=".txt,.md,.json,.csv,.log,.js,.ts,.py"
                    />
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold shadow-lg shadow-blue-900/20"
                    >
                        <Upload size={16} /> Upload Document
                    </button>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {documents.map((doc) => (
                    <div key={doc.id} className="bg-slate-800 border border-slate-700 rounded-xl p-4 hover:border-blue-500/50 transition-colors group">
                        <div className="flex justify-between items-start mb-3">
                            <input 
                                value={doc.title}
                                onChange={(e) => handleUpdateDoc(doc.id, 'title', e.target.value)}
                                className="bg-transparent text-white font-semibold border-b border-transparent focus:border-blue-500 focus:outline-none w-full mr-2"
                            />
                            <button onClick={() => handleDeleteDoc(doc.id)} className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <div className="flex gap-2 mb-3">
                            <span className="text-[10px] px-2 py-0.5 bg-slate-700 rounded text-slate-300">{doc.category}</span>
                            <span className="text-[10px] px-2 py-0.5 bg-slate-700 rounded text-slate-400">Upd: {doc.lastUpdated}</span>
                        </div>
                        <textarea 
                            value={doc.content}
                            onChange={(e) => handleUpdateDoc(doc.id, 'content', e.target.value)}
                            className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded p-2 text-xs text-slate-300 font-mono resize-none focus:outline-none focus:border-slate-500"
                        />
                    </div>
                ))}
            </div>
        </div>
    );

    const renderWorkflows = () => (
        <div className="p-6 h-full overflow-y-auto">
             <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Workflow Automations</h2>
                <p className="text-slate-400 text-sm">One-click actions powered by Nexus Agent capabilities.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    { title: "IT Ticket Creator", desc: "Report hardware or software issues directly to Jira.", icon: <Cpu className="text-purple-400"/>, prompt: "I need to open an IT ticket. My VPN is not connecting." },
                    { title: "Meeting Scheduler", desc: "Find free slots and send invites to participants.", icon: <Zap className="text-yellow-400"/>, prompt: "Schedule a 30min sync with the engineering team for next Tuesday morning." },
                    { title: "Policy Summarizer", desc: "Turn complex documents into bullet points.", icon: <FileText className="text-blue-400"/>, prompt: "Summarize the 'Remote Work Policy' document for me in 3 bullet points." },
                    { title: "Announcement Draft", desc: "Write professional internal comms.", icon: <MessageSquare className="text-green-400"/>, prompt: "Draft an announcement about the office closure for the upcoming holiday." },
                ].map((wf, idx) => (
                    <button 
                        key={idx}
                        onClick={() => handleSendMessage(wf.prompt)}
                        className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:bg-slate-750 hover:border-blue-500/50 hover:-translate-y-1 transition-all text-left group"
                    >
                        <div className="bg-slate-900 w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            {wf.icon}
                        </div>
                        <h3 className="text-white font-bold mb-1">{wf.title}</h3>
                        <p className="text-slate-400 text-xs leading-relaxed">{wf.desc}</p>
                    </button>
                ))}
            </div>
        </div>
    );

    const renderBidManagerOverview = () => (
        <>
            <div className="space-y-12 max-w-5xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <img src="https://www.rib-software.com/app/uploads/2024/04/bid-management-roles.png.webp?utm_source=chatgpt.com" className="rounded-lg border border-slate-800 h-32 w-full object-cover hover:scale-105 transition-transform" alt="Bid Management" />
                    <img src="https://jobsoidstorage.blob.core.windows.net/job-images/JobDescription/Image/1011-bid-manager-20210409112244659.png?utm_source=chatgpt.com" className="rounded-lg border border-slate-800 h-32 w-full object-cover hover:scale-105 transition-transform" alt="Process" />
                    <img src="https://loopio.com/wp-content/uploads/2022/09/5-steps-of-the-rfp-process.jpg?utm_source=chatgpt.com" className="rounded-lg border border-slate-800 h-32 w-full object-cover hover:scale-105 transition-transform" alt="RFP Process" />
                    <img src="https://images.prismic.io/responsiveio/Z6ERipbqstJ9-LtH_8_process_V2-1-2.jpg?auto=format%2Ccompress&utm_source=chatgpt.com" className="rounded-lg border border-slate-800 h-32 w-full object-cover hover:scale-105 transition-transform" alt="Bid Flow" />
                </div>
                {/* Core Responsibilities */}
                <section>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Briefcase className="text-blue-400" size={20}/> 1. Core Responsibilities
                    </h3>
                    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-800 text-slate-200">
                                <tr>
                                    <th className="p-4 w-1/3">Responsibility Area</th>
                                    <th className="p-4">Description</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800 text-slate-300">
                                {[
                                    ["RFP/RFI Analysis", "Understand scope, requirements, evaluation criteria, timelines, and buyer needs."],
                                    ["Bid Planning & Strategy", "Build the win strategy, identify solution differentiators, align with sales leadership."],
                                    ["Stakeholder Coordination", "Work with SMEs, architects, pricing, legal, finance, delivery teams to gather inputs."],
                                    ["Proposal Management", "Own the creation of the full proposal document (technical, commercial, compliance)."],
                                    ["Risk & Gap Assessment", "Identify delivery risks, estimation gaps, compliance issues, and mitigation plans."],
                                    ["Costing & Pricing Coordination", "Collaborate with finance and delivery teams to finalize T&M, fixed bid, or hybrid pricing."],
                                    ["Timeline & Governance Control", "Create the bid schedule, run daily stand-ups, ensure deliverables meet deadlines."],
                                    ["Quality & Compliance Review", "Ensure that the proposal meets all customer requirements, RFP formatting, and legal terms."],
                                    ["Submission & Post-Bid Follow-up", "Manage final submission, provide clarifications, track status, and support negotiations."]
                                ].map(([area, desc], i) => (
                                    <tr key={i} className="hover:bg-slate-800/50">
                                        <td className="p-4 font-semibold text-blue-200">{area}</td>
                                        <td className="p-4">{desc}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Key Skills */}
                <section>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Award className="text-purple-400" size={20}/> 2. Key Skills Required
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            ["Management Skills", "Project management, task delegation, time management."],
                            ["Technical Understanding", "Interpret solutions (Cloud, DevOps, AI, APIs)."],
                            ["Writing & Communication", "Storytelling, executive summaries, customer messaging."],
                            ["Commercial Acumen", "Pricing models, TCO, ROI, margins."],
                            ["Analytical Skills", "RFP breakdown, compliance matrix, risk assessment."],
                            ["Collaboration", "Cross-functional leadership without formal authority."]
                        ].map(([title, desc], i) => (
                            <div key={i} className="p-4 bg-slate-900 border border-slate-800 rounded-lg hover:border-purple-500/50 transition-colors">
                                <h4 className="text-purple-300 font-bold mb-1">{title}</h4>
                                <p className="text-slate-400 text-xs">{desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Workflow */}
                <section>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Zap className="text-yellow-400" size={20}/> 3. Typical Bid Manager Workflow
                    </h3>
                    <div className="relative border-l-2 border-slate-800 ml-4 space-y-8">
                        {[
                            ["1. RFP Intake", "Understand scope, constraints, questions, deadlines."],
                            ["2. Kick-Off Meeting", "Align stakeholders, define roles & responsibilities (RACI)."],
                            ["3. Solutioning Phase", "Work with architects & SMEs to shape the technical and delivery solution."],
                            ["4. Costing & Estimation", "Engage delivery, PMO, finance for accurate and competitive pricing."],
                            ["5. Proposal Drafting", "Write technical, functional, delivery, and commercial sections."],
                            ["6. Internal Reviews", "Red/Blue team reviews, executive approvals, pricing validation."],
                            ["7. Final Packaging", "Formatting, graphics, compliance, sign-offs."],
                            ["8. Submission", "Upload/email portal submission, ensure no deviation from format."]
                        ].map(([step, desc], i) => (
                            <div key={i} className="relative pl-8">
                                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-yellow-500"></span>
                                <h4 className="text-slate-200 font-bold text-sm">{step}</h4>
                                <p className="text-slate-500 text-xs mt-1">{desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Deliverables & KPIs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <section>
                         <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <FileCheck className="text-green-400" size={20}/> 4. Deliverables
                        </h3>
                        <ul className="space-y-2 text-sm text-slate-300">
                            {[
                                "Compliance Matrix",
                                "Bid Plan & Schedule",
                                "Proposal Document Pack",
                                "Cost Sheet & Pricing Summary",
                                "Executive Summary",
                                "Risk Register"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 bg-slate-900 p-2 rounded border border-slate-800">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </section>
                    <section>
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <BarChart className="text-red-400" size={20}/> 5. KPIs
                        </h3>
                        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-3">
                            {[
                                ["Win Rate", "% of bids won vs. submitted"],
                                ["Bid Quality", "Alignment with customer criteria"],
                                ["Timely Delivery", "% submitted before deadline"],
                                ["Cost Accuracy", "Deviations from forecasted margins"]
                            ].map(([kpi, metric], i) => (
                                <div key={i} className="flex justify-between items-center text-sm border-b border-slate-800 last:border-0 pb-2 last:pb-0">
                                    <span className="font-semibold text-slate-200">{kpi}</span>
                                    <span className="text-slate-500 text-xs">{metric}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Resources */}
                <section className="bg-slate-900/50 p-6 rounded-xl border border-dashed border-slate-700">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">External Resources</h3>
                    <div className="flex gap-4 flex-wrap">
                        <a href="https://www.apmp.org/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-xs text-blue-300 transition-colors">
                            <ExternalLink size={12} /> APMP Standards
                        </a>
                        <a href="https://www.indeed.com/career-advice/career-development/bid-manager" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-xs text-blue-300 transition-colors">
                            <ExternalLink size={12} /> Indeed Career Guide
                        </a>
                        <a href="https://www.sandler.com/blog/writing-winning-proposals/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-xs text-blue-300 transition-colors">
                            <ExternalLink size={12} /> Sandler Proposal Guide
                        </a>
                    </div>
                </section>
            </div>
        </>
    );

    const renderBidManagerJD = () => (
        <div className="max-w-4xl mx-auto mt-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 relative" id="generated-jd">
                <button 
                    onClick={handleCopyJD}
                    className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-slate-400 transition-colors"
                    title="Copy to Clipboard"
                >
                    {copied ? <Check size={18} className="text-emerald-400"/> : <Copy size={18} />}
                </button>

                <h2 className="text-2xl font-bold text-white mb-6">Job Description: Bid Manager</h2>
                
                <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
                    <div className="border-b border-slate-800 pb-6">
                        <h3 className="text-lg font-bold text-white mb-2">About the Role</h3>
                        <p>
                            We are seeking a strategic and organized <strong>Bid Manager</strong> to orchestrate the end-to-end bid management process for our IT Services division. In this role, you will lead cross-functional teams to produce high-quality, compliant, and competitive proposals for RFPs, RFIs, and SOWs. You will act as the bridge between Sales, Technical Delivery, Finance, and Legal to ensure we win new business.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Key Responsibilities</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>RFP Analysis:</strong> Lead the intake process, analyzing scope, requirements, evaluation criteria, and timelines.</li>
                            <li><strong>Bid Planning & Strategy:</strong> Develop win strategies, identify differentiators, and align with sales leadership.</li>
                            <li><strong>Proposal Management:</strong> Own the end-to-end creation of the proposal document, including technical, commercial, and compliance sections.</li>
                            <li><strong>Stakeholder Coordination:</strong> Collaborate with SMEs, Architects, Legal, and Finance to gather necessary inputs.</li>
                            <li><strong>Costing & Governance:</strong> Coordinate pricing models (T&M, Fixed Bid) and manage the bid schedule/governance (stand-ups).</li>
                            <li><strong>Risk Assessment:</strong> Identify delivery risks, estimation gaps, and mitigation plans.</li>
                            <li><strong>Submission:</strong> Ensure final quality review, formatting, and on-time submission.</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Required Skills & Qualifications</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong>Experience:</strong> 5+ years in Bid Management or Proposal Writing, preferably in the Software/IT industry.</li>
                            <li><strong>Technical Acumen:</strong> Ability to interpret technical solutions (Cloud, DevOps, AI, APIs) to write compelling narratives.</li>
                            <li><strong>Project Management:</strong> Strong skills in task delegation, time management, and cross-functional leadership.</li>
                            <li><strong>Communication:</strong> Exceptional proposal writing, storytelling, and executive summary drafting skills.</li>
                            <li><strong>Commercial Awareness:</strong> Understanding of pricing models, ROI, and revenue projections.</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white mb-3">Performance Metrics (KPIs)</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Win Rate (% of bids won).</li>
                            <li>Bid Quality Score (Alignment with customer criteria).</li>
                            <li>Timely Delivery (% submitted before deadline).</li>
                            <li>Cost Accuracy (Adherence to forecasted margins).</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderBidManager = () => (
        <div className="p-6 h-full overflow-y-auto">
             <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Bid Manager Resources</h2>
                    <p className="text-slate-400 text-sm">Comprehensive guide for the Bid Manager role.</p>
                </div>
                <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
                    <button 
                        onClick={() => setBidManagerView('overview')}
                        className={`px-4 py-1.5 rounded text-xs font-semibold transition-colors ${bidManagerView === 'overview' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        Role Overview
                    </button>
                    <button 
                        onClick={() => setBidManagerView('jd')}
                        className={`px-4 py-1.5 rounded text-xs font-semibold transition-colors ${bidManagerView === 'jd' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        Job Description
                    </button>
                </div>
            </div>
            
            {bidManagerView === 'overview' ? renderBidManagerOverview() : renderBidManagerJD()}
        </div>
    );

    const renderVibeCoding = () => (
        <div className="p-6 h-full overflow-y-auto bg-slate-950 text-slate-300">
            <div className="mb-8 border-b border-slate-800 pb-6">
                <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Palette className="text-pink-500" size={32} />
                    Vibe Coding: UI AI Engine
                </h1>
                <p className="text-slate-400">Instructions and specifications for the AI-Driven UI Optimization Engine.</p>
            </div>

            <div className="max-w-6xl mx-auto space-y-10">
                
                {/* 1. Core Objective */}
                <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Target className="text-blue-400" size={20}/> 1. Core Objective
                    </h2>
                    <p className="leading-relaxed">
                        Build an AI engine that analyzes an entire application’s UI (screens, flows, components) and generates:
                        UI issue detection, UX heuristics evaluation, Accessibility violations, Behavioural flow optimizations, 
                        Auto-generated design recommendations, and Prototype-ready component suggestions.
                    </p>
                </section>

                {/* 2. System Capabilities */}
                <section>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Cpu className="text-purple-400" size={20}/> 2. System Capabilities Summary
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { title: "Layout Analyzer", desc: "Detects misaligned, misplaced, or poorly grouped UI elements.", icon: <Layout className="text-blue-400"/> },
                            { title: "Typography Engine", desc: "Evaluates font size, hierarchy, readability.", icon: <Type className="text-orange-400"/> },
                            { title: "Accessibility Scanner", desc: "WCAG 2.2 text/background contrast + visual impairment simulation.", icon: <Eye className="text-green-400"/> },
                            { title: "Behaviour Flow Mapper", desc: "Click path simulation + unnecessary steps.", icon: <MousePointer2 className="text-red-400"/> },
                            { title: "Filter/Pagination", desc: "Determines filter need based on data density.", icon: <Filter className="text-yellow-400"/> },
                            { title: "Microcopy Optimizer", desc: "NLP-driven content tone, clarity, and error message refinement.", icon: <FileText className="text-cyan-400"/> },
                            { title: "Prototype Generator", desc: "Generates layout alternatives using Material UI/Tailwind.", icon: <Code className="text-pink-400"/> },
                        ].map((cap, i) => (
                            <div key={i} className="bg-slate-900 border border-slate-800 p-4 rounded-lg hover:border-slate-600 transition-colors">
                                <div className="mb-3">{cap.icon}</div>
                                <h3 className="font-bold text-white mb-1">{cap.title}</h3>
                                <p className="text-xs text-slate-400">{cap.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 3. AI Detection Rules */}
                <section>
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <ScanEye className="text-emerald-400" size={20}/> 3. AI Detection → Recommendation Rules
                    </h2>
                    
                    <div className="space-y-8">
                        {/* 3.1 Layout */}
                        <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                            <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-800 font-bold text-slate-200">3.1 Layout & Component Placement</div>
                            <table className="w-full text-sm text-left">
                                <thead className="text-slate-400 bg-slate-900/50 text-xs uppercase">
                                    <tr><th className="px-4 py-2">Detection Rule</th><th className="px-4 py-2">AI Recommendation</th></tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {[
                                        ["CTA below the fold", "Move CTA to visible viewport first screen"],
                                        ["Scattered filters", "Group all filters into a unified sidebar/topbar component"],
                                        ["Misaligned elements", "Snap components to grid → 8px spacing rule"],
                                        ["Floating button overlaps", "Reposition using safe-area constraints"]
                                    ].map(([rule, rec], i) => (
                                        <tr key={i} className="hover:bg-slate-800/30"><td className="px-4 py-2 font-mono text-xs text-pink-300">{rule}</td><td className="px-4 py-2">{rec}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* 3.2 Typography */}
                         <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                            <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-800 font-bold text-slate-200">3.2 Typography Intelligence</div>
                            <table className="w-full text-sm text-left">
                                <thead className="text-slate-400 bg-slate-900/50 text-xs uppercase">
                                    <tr><th className="px-4 py-2">Detection Rule</th><th className="px-4 py-2">Recommendation</th></tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {[
                                        ["Paragraph density > 16–18 words/line", "Reduce width or increase line-height by 10–15%"],
                                        ["Header & subheader look same", "Increase subheader to 18–20px medium"],
                                        ["Poor visual hierarchy", "Apply H1 → H6 scale + weight corrections"],
                                        ["Emotional tone mismatch", "Suggest alternative tonal variants"]
                                    ].map(([rule, rec], i) => (
                                        <tr key={i} className="hover:bg-slate-800/30"><td className="px-4 py-2 font-mono text-xs text-orange-300">{rule}</td><td className="px-4 py-2">{rec}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* 3.3 Accessibility */}
                         <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                            <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-800 font-bold text-slate-200">3.3 Accessibility: WCAG 2.2+</div>
                            <table className="w-full text-sm text-left">
                                <thead className="text-slate-400 bg-slate-900/50 text-xs uppercase">
                                    <tr><th className="px-4 py-2">Issue</th><th className="px-4 py-2">Fix</th></tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800">
                                    {[
                                        ["Contrast ratio < 4.5:1", "Adjust text to darker shade or lighten background"],
                                        ["Icons unreadable on dark mode", "Update tokenized theme values"],
                                        ["Color-blind unsafe palette", "Auto-generate accessible palette set"]
                                    ].map(([rule, rec], i) => (
                                        <tr key={i} className="hover:bg-slate-800/30"><td className="px-4 py-2 font-mono text-xs text-green-300">{rule}</td><td className="px-4 py-2">{rec}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* 4. AI Output Format */}
                <section>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <FileJson className="text-yellow-400" size={20}/> 4. AI Output Format (JSON Spec)
                    </h2>
                    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-x-auto">
<pre>{`{
  "layout_issues": [
    {
      "component": "CTA Button",
      "issue": "Below the fold",
      "fix": "Move to top section"
    }
  ],
  "typography": {
    "paragraph_density": "17 words/line",
    "recommendation": "Increase line-height by 12%"
  },
  "accessibility": {
    "contrast_issue": true,
    "suggested_color": "#222222"
  },
  "flow_optimization": {
    "current_clicks": 6,
    "recommended_clicks": 3,
    "fix": "Skip redundant address confirmation"
  }
}`}</pre>
                    </div>
                </section>

                {/* 5. Core Engine Logic */}
                <section>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Code className="text-blue-500" size={20}/> 5. Core Engine Logic (Pseudocode)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-200">Layout Analyzer</h3>
                            <div className="bg-slate-900 border border-slate-800 rounded p-3 font-mono text-[10px] text-blue-200">
<pre>{`def detect_misalignment(component_boxes):
    issues = []
    for c1, c2 in zip(component_boxes, component_boxes[1:]):
        if abs(c1['x'] - c2['x']) > 5:
            issues.append({
                "issue": "Misaligned components",
                "components": (c1['id'], c2['id'])
            })
    return issues`}</pre>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-200">Contrast Checker</h3>
                            <div className="bg-slate-900 border border-slate-800 rounded p-3 font-mono text-[10px] text-green-200">
<pre>{`def contrast_ratio(color1, color2):
    L1 = luminance(color1)
    L2 = luminance(color2)
    return (max(L1, L2) + 0.05) / (min(L1, L2) + 0.05)`}</pre>
                            </div>
                        </div>
                         <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-200">Behaviour Flow Analysis</h3>
                            <div className="bg-slate-900 border border-slate-800 rounded p-3 font-mono text-[10px] text-purple-200">
<pre>{`def optimize_click_path(flow_steps):
    if len(flow_steps) > 5:
        return {
            "current": len(flow_steps),
            "optimized": len(flow_steps) - 2,
            "action": "Merge validation + confirmation"
        }`}</pre>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-200">Smart Filter Logic</h3>
                            <div className="bg-slate-900 border border-slate-800 rounded p-3 font-mono text-[10px] text-yellow-200">
<pre>{`def recommend_filters(item_count):
    if item_count > 200:
        return ["category", "price", "ratings"]
    return []`}</pre>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. Sample Audit Report */}
                <section>
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <CheckCircle className="text-emerald-500" size={20}/> 7. Sample AI Audit Report
                    </h2>
                     <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="text-slate-400 bg-slate-900/50 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-2">Category</th>
                                    <th className="px-4 py-2">Issue Found</th>
                                    <th className="px-4 py-2">Recommendation</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {[
                                    ["Typography", "Sub-header blends with paragraph", "Increase size to 20px, medium"],
                                    ["CTA Placement", "Too low on page", "Move above the fold"],
                                    ["Color Accessibility", "Footer links fail contrast", "Use #0055CC"],
                                    ["Click Path", "Registration takes 5+ clicks", "Merge steps with inline validation"],
                                    ["Filters", "Missing for heavy product list", "Add dynamic filters"],
                                    ["Microcopy", "Vague error messages", "Improve clarity"]
                                ].map(([cat, issue, rec], i) => (
                                    <tr key={i} className="hover:bg-slate-800/30">
                                        <td className="px-4 py-2 font-bold text-slate-200">{cat}</td>
                                        <td className="px-4 py-2 text-red-300">{issue}</td>
                                        <td className="px-4 py-2 text-emerald-300">{rec}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* 8. References */}
                <section className="bg-slate-900/50 p-6 rounded-xl border border-dashed border-slate-700">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Reference Resources</h3>
                    <div className="flex gap-4 flex-wrap">
                        <a href="https://uxpilot.ai/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-xs text-blue-300 transition-colors">
                            <ExternalLink size={12} /> Try AI UX Analysis
                        </a>
                        <a href="https://www.figma.com/community/plugin/1339202278007297015/ai-design-reviewer-detect-ui-ux-accessibility-copy-issues" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-xs text-blue-300 transition-colors">
                            <ExternalLink size={12} /> Figma AI Design Reviewer
                        </a>
                    </div>
                </section>

            </div>
        </div>
    );

    return (
        <div className="flex h-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
            {/* Navigation Sidebar */}
            <div className="w-16 md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
                <div className="p-4 flex items-center gap-3 border-b border-slate-800">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Bot className="text-white" size={20} />
                    </div>
                    <span className="font-bold text-white hidden md:block tracking-tight">Nexus AI</span>
                </div>
                
                <nav className="flex-1 p-2 space-y-1 mt-4">
                    <button 
                        onClick={() => setActiveTab('chat')}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'chat' ? 'bg-blue-900/30 text-blue-400' : 'text-slate-400 hover:bg-slate-800'}`}
                    >
                        <MessageSquare size={20} />
                        <span className="hidden md:block text-sm font-medium">Assistant</span>
                    </button>
                    <button 
                         onClick={() => setActiveTab('knowledge')}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'knowledge' ? 'bg-blue-900/30 text-blue-400' : 'text-slate-400 hover:bg-slate-800'}`}
                    >
                        <Database size={20} />
                        <span className="hidden md:block text-sm font-medium">Knowledge Base</span>
                    </button>
                    <button 
                         onClick={() => setActiveTab('workflows')}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'workflows' ? 'bg-blue-900/30 text-blue-400' : 'text-slate-400 hover:bg-slate-800'}`}
                    >
                        <Zap size={20} />
                        <span className="hidden md:block text-sm font-medium">Automations</span>
                    </button>
                     <button 
                         onClick={() => setActiveTab('bidManager')}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'bidManager' ? 'bg-blue-900/30 text-blue-400' : 'text-slate-400 hover:bg-slate-800'}`}
                    >
                        <Target size={20} />
                        <span className="hidden md:block text-sm font-medium">Bid Manager Help</span>
                    </button>
                    <button 
                         onClick={() => setActiveTab('vibeCoding')}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${activeTab === 'vibeCoding' ? 'bg-blue-900/30 text-blue-400' : 'text-slate-400 hover:bg-slate-800'}`}
                    >
                        <Palette size={20} />
                        <span className="hidden md:block text-sm font-medium">Vibe Coding</span>
                    </button>
                </nav>

                <div className="p-4 border-t border-slate-800">
                     <button className="w-full flex items-center gap-3 p-2 text-slate-500 hover:text-slate-300 transition-colors">
                        <Settings size={18} />
                        <span className="hidden md:block text-xs">Platform Settings</span>
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-slate-950 relative">
                {activeTab === 'chat' && renderChat()}
                {activeTab === 'knowledge' && renderKnowledge()}
                {activeTab === 'workflows' && renderWorkflows()}
                {activeTab === 'bidManager' && renderBidManager()}
                {activeTab === 'vibeCoding' && renderVibeCoding()}
            </div>
        </div>
    );
};

export default InteractiveRag;
