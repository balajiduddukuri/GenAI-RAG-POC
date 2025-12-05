import { KnowledgeDocument, CodingProblem } from "../types";

// --- SIMULATED SERVICES (NO API KEY REQUIRED) ---

// Helper to delay execution to simulate network request
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- 1. MOCK INTERVIEW ANSWERS ---

const MOCK_INTERVIEW_DB: Record<string, string> = {
    // Intro
    "What is the latest work you've done on either GenAI, Agentic, or anything related to new technologies in general?": 
        "**Recent Project: Agentic Workflow Orchestrator**\n\n" +
        "Most recently, I built a multi-agent system using LangChain and Gemini. The goal was to automate customer support ticket resolution.\n\n" +
        "*   **Architecture:** We used a 'Router' agent to classify incoming tickets (Technical vs. Billing) and delegate them to specialized sub-agents.\n" +
        "*   **Tech Stack:** Python, FastAPI, ChromaDB for vector storage, and React for the frontend.\n" +
        "*   **Key Achievement:** Reduced Level 1 support manual review by 60% by implementing a 'Human-in-the-loop' verification step only for low-confidence scores.",

    "Are you into building the LLM? Are you more into the development of the model (training, fine-tuning) or into using the model (calling APIs)?":
        "**I fit into the 'AI Application Engineer' / 'AI Architect' category.**\n\n" +
        "While I understand the fundamentals of back-propagation and transformer architecture (Attention mechanisms), my expertise lies in **utilizing** these models to solve business problems.\n\n" +
        "*   **Focus:** Prompt Engineering, RAG Pipelines, Tool Calling, and System Integration.\n" +
        "*   **Fine-tuning:** I have experience with PEFT (Parameter-Efficient Fine-Tuning) using LoRA for specific domain adaptation, but I don't typically pre-train base models from scratch due to the immense compute requirements.",

    "What was the problem at hand in your most recent GenAI project, how did you solve it, and what technical approach did you take?":
        "**Problem: Hallucinations in Legal Document Analysis**\n\n" +
        "Our legal bot was inventing case laws that didn't exist.\n\n" +
        "**Solution: Advanced RAG Pipeline**\n" +
        "1.  **Strict Context:** I engineered the system prompt to return 'I do not know' if the answer wasn't explicitly in the retrieved chunks.\n" +
        "2.  **Citation Mode:** Implemented a citation mechanism where the model must reference the specific metadata ID of the chunk used.\n" +
        "3.  **Reranking:** We added a Cross-Encoder reranking step after the initial vector retrieval to filter out irrelevant chunks before passing them to the LLM context window.",

    // RAG
    "Does your model read images, tables, and other graphs or any other visualization from the knowledge base? Or only text?":
        "**Multimodal RAG Capabilities**\n\n" +
        "In my current architecture, we primarily process **text and markdown tables**.\n\n" +
        "However, for images/graphs, we use a multi-modal embedding model (like Gemini 1.5 Pro or CLIP).\n" +
        "*   **Technique:** We generate text descriptions (captions) for images during the ingestion phase using a Vision model. We index these captions.\n" +
        "*   **Retrieval:** When a user queries, we match against the text description. We then retrieve the original image to display in the UI along with the text answer.",

    "What type of chunking techniques have you utilized in the project you mentioned?":
        "**Chunking Strategies Used:**\n\n" +
        "1.  **Semantic Chunking:** Instead of arbitrary character counts, we split by markdown headers (#, ##) and paragraphs. This keeps related concepts together.\n" +
        "2.  **Recursive Character Splitter:** For raw text, we use a recursive splitter (checking for newlines first, then spaces) with a chunk size of 1000 tokens and an overlap of 200 tokens.\n" +
        "3.  **Why Overlap?** The overlap is crucial to ensure context isn't lost if a sentence is cut right in the middle of a boundary.",

    "Does your model compare the retrieved output from vector database? Is there any algorithm that does that comparison?":
        "**Similarity Search Algorithms**\n\n" +
        "Yes, the comparison happens in the Vector Database.\n\n" +
        "*   **Cosine Similarity:** The standard metric we use. It measures the cosine of the angle between the query vector and the document vectors. (1 = identical direction, 0 = orthogonal).\n" +
        "*   **Dot Product:** We sometimes use Dot Product if the vectors are normalized, as it is computationally faster.\n" +
        "The model itself (the LLM) does not compare vectors; the **Retriever** (database) compares vectors and sends text to the LLM.",

    "The chunk and your query is single, so does it compare with all vectors, or is there some optimization?":
        "**Optimization: HNSW (Hierarchical Navigable Small World)**\n\n" +
        "It does **not** compare with all vectors (which would be O(N) or 'Flat Search'). That is too slow for millions of records.\n\n" +
        "We use an Approximate Nearest Neighbor (ANN) index, specifically HNSW.\n" +
        "*   **How it works:** It builds a multi-layer graph. It starts searching at the top layer (sparse connections) to zoom in on the general neighborhood, then drills down to lower layers (dense connections) for precision.\n" +
        "*   **Speed:** This reduces complexity to O(log N).",

    "When you index the vector database, what algorithm does it use? Does it compare with every chunk (cosine) or use an optimized way?":
        "**Indexing vs. Querying**\n\n" +
        "When **indexing** (inserting), the database places the vector into the HNSW graph structure. It connects the new node to its nearest neighbors in the graph.\n\n" +
        "When **querying**, it uses the graph traversal I mentioned (Greedy Search on the graph) to find the nearest neighbors without scanning the entire dataset. It trades a tiny bit of accuracy (Recall < 100%) for massive speed gains.",

    // LLM Principles
    "What is the basic difference between the reasoning model and in general normal alignment (algorithm)?":
        "**Reasoning Models (Chain of Thought) vs. Standard Alignment**\n\n" +
        "*   **Standard Alignment (RLHF):** Trains the model to give the 'preferred' answer immediately. It focuses on style, safety, and conciseness.\n" +
        "*   **Reasoning Models (e.g., o1, Gemini Thinking):** Are trained to generate 'hidden' chain-of-thought tokens *before* the final answer. They effectively 'talk to themselves' to break down the problem, verify logic, and backtrack if necessary, before outputting the final response to the user.",

    "Why are the LLMs non-deterministic (producing different outputs for the same input)?":
        "**Probabilistic Token Generation**\n\n" +
        "LLMs don't pick *the* next word; they calculate a **probability distribution** for all possible next words.\n\n" +
        "*   **Temperature:** If Temperature > 0, the model samples from this distribution randomly. A temperature of 0.7 means it might sometimes pick the 2nd or 3rd most likely word to add variety.\n" +
        "*   **Floating Point Math:** Even with Temperature = 0, slight differences in GPU floating-point operations (parallelism order) can occasionally cause minor divergence in very long sequences.",

    "What is the difference between Top-P and Top-K (sampling techniques)?":
        "**Sampling Strategies**\n\n" +
        "These control how the model picks the next token from the probability list:\n\n" +
        "1.  **Top-K:** The model strictly looks at the top K candidates (e.g., top 50 words) and zeroes out the rest. It cuts off the 'long tail' of bad answers.\n" +
        "2.  **Top-P (Nucleus Sampling):** The model sums up the probabilities of the top words until the sum reaches P (e.g., 0.9). It samples from that dynamic set. This is more adaptive; if the model is confident, the set is small. If it's unsure, the set is larger.",

    // Coding
    "From the given two set of arrays, your function should be able to find the maximum sum possible (by switching between two sorted arrays at common elements).":
        "**Algorithmic Approach: Two Pointers (Greedy)**\n\n" +
        "Since the arrays are sorted, we can iterate through both simultaneously to find common elements (bridges).\n\n" +
        "*   **Logic:** We calculate the sum of elements between two bridges for both arrays independently. At each bridge (common element), we pick the path (Array 1 or Array 2) that gave the higher sum up to that point, add the bridge value, and reset the local sums.\n" +
        "*   **Complexity:** Time: O(M + N) because we traverse each array once. Space: O(1) as we only use variables for sums."
};

export const generateInterviewAnswer = async (question: string, context?: string): Promise<string> => {
  await wait(800 + Math.random() * 1000); // Simulate "Thinking" time

  // Try to find exact match
  if (MOCK_INTERVIEW_DB[question]) {
      return MOCK_INTERVIEW_DB[question];
  }

  // Fallback if question text varies slightly (simple keyword match)
  const lowerQ = question.toLowerCase();
  if (lowerQ.includes('chunking')) return MOCK_INTERVIEW_DB["What type of chunking techniques have you utilized in the project you mentioned?"];
  if (lowerQ.includes('hnsw') || lowerQ.includes('index')) return MOCK_INTERVIEW_DB["The chunk and your query is single, so does it compare with all vectors, or is there some optimization?"];
  if (lowerQ.includes('agentic')) return MOCK_INTERVIEW_DB["What is the latest work you've done on either GenAI, Agentic, or anything related to new technologies in general?"];

  return "**Simulated AI Response:**\n\nI can answer this based on General AI principles. The question asks about technical implementation. In a production environment, I would focus on scalability, latency (using caching), and evaluation metrics (using RAGAS or TruLens) to ensure the system performs reliably.";
};

// --- 2. MOCK CODING SOLUTION ---

// Specific solutions for popular problems
const DETAILED_SOLUTIONS: Record<string, string> = {
    "Two Sum": `
# Two Sum - Solution

## Approach: Hash Map
We can solve this efficiently by using a hash map to check for the difference between the target and the current element.

1. Initialize an empty hash map.
2. Iterate through the array.
3. For each element \`num\`, calculate \`diff = target - num\`.
4. If \`diff\` is in the map, return indices \`[map[diff], i]\`.
5. Otherwise, store the current element and its index in the map.

## Complexity
- **Time:** O(n) - We traverse the list once.
- **Space:** O(n) - The map stores at most n elements.

## Python Implementation

\`\`\`python
def twoSum(nums: List[int], target: int) -> List[int]:
    prevMap = {}  # val : index

    for i, n in enumerate(nums):
        diff = target - n
        if diff in prevMap:
            return [prevMap[diff], i]
        prevMap[n] = i
    return []
\`\`\`
    `,
    "Valid Palindrome": `
# Valid Palindrome - Solution

## Approach: Two Pointers
We can use two pointers, one starting at the beginning and one at the end of the string.

1. Initialize \`l = 0\` and \`r = len(s) - 1\`.
2. While \`l < r\`, move pointers inward skipping non-alphanumeric characters.
3. Compare characters at \`l\` and \`r\`. If they differ (case-insensitive), return False.
4. If pointers meet, return True.

## Complexity
- **Time:** O(n)
- **Space:** O(1)

## Python Implementation

\`\`\`python
def isPalindrome(s: str) -> bool:
    l, r = 0, len(s) - 1

    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while r > l and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l, r = l + 1, r - 1
    return True
\`\`\`
    `
};

const DEFAULT_PYTHON_TEMPLATE = (title: string, desc: string) => `
# ${title} - AI Generated Solution

## Problem Analysis
${desc}

## Suggested Approach
For this type of problem, we typically aim to optimize time complexity. 
1. **Analyze Constraints:** Check if input size allows O(N) or requires O(log N).
2. **Data Structure:** Choose appropriate structures (Hash Map, Stack, Heap).
3. **Algorithm:** Implement the logic step-by-step.

## Complexity Estimation
- **Time:** O(N) or O(N log N) depending on sorting/traversal.
- **Space:** O(N) for auxiliary storage.

## Python Skeleton

\`\`\`python
class Solution:
    def solve(self, input_data):
        # Initialize variables
        result = []
        
        # Iterate or Process
        # TODO: Implement core logic for '${title}'
        
        return result
\`\`\`

*Note: This is a generated template based on the problem title. Full implementation details vary based on specific edge cases.*
`;

export const solveCodingChallenge = async (problem?: CodingProblem): Promise<string> => {
    await wait(800 + Math.random() * 700); // Simulate generation

    if (!problem) {
        // Fallback for the "Max Sum Path" legacy call if necessary
        return DETAILED_SOLUTIONS["Two Sum"]; 
    }

    if (DETAILED_SOLUTIONS[problem.title]) {
        return DETAILED_SOLUTIONS[problem.title];
    }

    // Dynamic Template for the other 98 questions
    return DEFAULT_PYTHON_TEMPLATE(problem.title, problem.description);
}

// --- 3. LOCAL RAG SIMULATION (Nexus Platform) ---

export const performPlatformQuery = async (documents: KnowledgeDocument[], query: string, history: string): Promise<{answer: string, sources: string[]}> => {
    await wait(1000); // Simulate retrieval + generation

    const qLower = query.toLowerCase();
    
    // --- WORKFLOW SIMULATION ---
    if (qLower.includes("draft") || qLower.includes("write") || qLower.includes("email")) {
        return {
            answer: `**Draft Generated:**\n\nSubject: Update regarding your request\n\nHi Team,\n\nBased on your request "${query}", I have outlined the following points:\n\n*   [Content Placeholder]\n*   [Content Placeholder]\n\nPlease review and let me know if you need changes.\n\nBest,\nNexus Assistant`,
            sources: []
        };
    }
    
    if (qLower.includes("ticket") || qLower.includes("support") || qLower.includes("jira")) {
        return {
            answer: `✅ **Ticket Created Successfully**\n\n**Ticket ID:** IT-${Math.floor(Math.random() * 10000)}\n**Priority:** Normal\n**Assigned To:** Help Desk\n\nYou will receive an email notification shortly.`,
            sources: []
        };
    }

    if (qLower.includes("schedule") || qLower.includes("meeting") || qLower.includes("calendar")) {
        return {
            answer: `📅 **Meeting Scheduled**\n\nI have sent a calendar invite for the next available slot:\n**Tuesday, 10:00 AM - 10:30 AM**\n\nAttendees have been notified.`,
            sources: []
        };
    }

    // --- KNOWLEDGE RETRIEVAL SIMULATION ---
    // Simple keyword matching scoring
    const scoredDocs = documents.map(doc => {
        let score = 0;
        const contentLower = doc.content.toLowerCase();
        const titleLower = doc.title.toLowerCase();
        const keywords = qLower.split(' ').filter(w => w.length > 3); // Ignore small words

        keywords.forEach(word => {
            if (contentLower.includes(word)) score += 2;
            if (titleLower.includes(word)) score += 5;
            
            // Boost for Vibe Coding / Design terms
            if (doc.title.includes("Vibe Coding") || doc.title.includes("UI Optimization")) {
                if (['design', 'ui', 'layout', 'color', 'contrast', 'accessibility', 'font', 'typography', 'button', 'cta', 'fold'].some(term => word.includes(term))) {
                    score += 10;
                }
            }
        });

        return { doc, score };
    });

    // Sort by score
    scoredDocs.sort((a, b) => b.score - a.score);
    const relevantDocs = scoredDocs.filter(d => d.score > 0).slice(0, 2); // Top 2

    if (relevantDocs.length === 0) {
        return {
            answer: "I couldn't find specific information about that in the company knowledge base. I can help you draft a request to HR or IT if you'd like?",
            sources: []
        };
    }

    // Construct Answer
    const topDoc = relevantDocs[0].doc;
    const sources = relevantDocs.map(d => d.doc.id);
    
    let answerText = `Based on the **${topDoc.title}**, here is what I found:\n\n`;
    
    // Simple summarization mock (just returning relevant sentences or full content if short)
    if (topDoc.content.length > 200) {
        answerText += topDoc.content.substring(0, 200) + "...";
    } else {
        answerText += topDoc.content;
    }

    if (relevantDocs.length > 1) {
        answerText += `\n\nI also checked **${relevantDocs[1].doc.title}** which mentions similar protocols.`;
    }

    answerText += `\n\n{{Source: ${topDoc.id}}}`;

    return {
        answer: answerText,
        sources: sources
    };
}