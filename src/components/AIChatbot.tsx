import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles, Zap, Settings, Loader2, Volume2, VolumeX, Minus, Maximize2 } from 'lucide-react';
import { profile, services, projects, skills } from '../data/portfolio';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

type AIProvider = 'openai' | 'gemini';

const AIChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: `Hi! I'm Wambia Kennedy's AI assistant. I know everything about him - his skills, projects, services, and experience. Ask me anything!`,
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [aiProvider, setAiProvider] = useState<AIProvider>('gemini');
    const [showSettings, setShowSettings] = useState(false);
    const [showReminder, setShowReminder] = useState(false);
    // Voice settings
    const [voiceEnabled, setVoiceEnabled] = useState(false);
    const synth =
        typeof window !== 'undefined' && 'speechSynthesis' in window
            ? window.speechSynthesis
            : null;

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        }
    }, [isOpen]);

    // Listen for custom open event (e.g. from FloatingActions)
    useEffect(() => {
        const handleOpenChat = () => setIsOpen(true);
        window.addEventListener('openChatbot', handleOpenChat);
        return () => window.removeEventListener('openChatbot', handleOpenChat);
    }, []);

    // Show reminder after 7 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isOpen) {
                setShowReminder(true);
            }
        }, 7000);
        return () => clearTimeout(timer);
    }, [isOpen]);



    // Text to Speech Function
    const speak = (text: string) => {
        if (!voiceEnabled || !synth) return;

        // Cancel any current speech
        synth.cancel();

        // sophisticated text cleaning for speech
        const cleanText = text
            // Remove markdown buttons [[Label|URL]]
            .replace(/\[\[.*?\|.*?\]\]/g, '')
            // Remove markdown bold
            .replace(/\*\*/g, '')
            .replace(/\*/g, '')
            // Remove links
            .replace(/https?:\/\/[^\s]+/g, '')
            // Expand abbreviations and currency
            .replace(/Ksh\./g, 'Kenyan Shillings')
            .replace(/Ksh/g, 'Kenyan Shillings')
            .replace(/\bOMG\b/g, 'Oh my god')
            .replace(/\be\.g\.\b/g, 'for example')
            .replace(/\bi\.e\.\b/g, 'that is')
            .replace(/\betc\b/g, 'et cetera')
            .replace(/\bAI\b/g, 'A I')
            // Remove emojis (ranges of surrogate pairs)
            .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2700}-\u{27BF}]/gu, '');

        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 1.0; // Normal speed
        utterance.pitch = 1.0; // Normal pitch
        utterance.onend = () => { };

        // Try to pick a natural sounding voice (prioritize Google US English or similar high quality)
        const voices = synth.getVoices();
        const preferredVoice = voices.find(v =>
            (v.name.includes('Google') && v.lang.includes('en-US')) ||
            v.name.includes('Natural') ||
            (v.lang.includes('en') && !v.name.includes('Microsoft'))
        ) || voices[0];

        if (preferredVoice) utterance.voice = preferredVoice;

        synth.speak(utterance);
    };

    // Replace basic markdown with styled elements and ACTION BUTTONS
    const formatMessage = (content: string) => {
        const parts = content.split(/(\*\*.*?\*\*|\[\[.*?\|.*?\]\]|\[[^\]]+\]\([^)]+\)|\[.*?\|.*?\])/g);

        return parts.map((part, index) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return (
                    <span key={index} className="font-bold text-primary-500">
                        {part.slice(2, -2)}
                    </span>
                );
            }

            // Standard markdown link [Label](URL)
            const mdLinkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
            if (mdLinkMatch) {
                const [, label, url] = mdLinkMatch;
                const isMailto = url.startsWith('mailto:');
                return (
                    <a
                        key={index}
                        href={url}
                        target={isMailto ? undefined : "_blank"}
                        rel={isMailto ? undefined : "noopener noreferrer"}
                        className="underline font-semibold text-primary-500 hover:text-primary-400"
                    >
                        {label}
                    </a>
                );
            }

            // Action button syntax [[Label|URL]] or [Label|URL]
            if ((part.startsWith('[[') && part.endsWith(']]')) || (part.startsWith('[') && part.endsWith(']'))) {
                const inner = part.startsWith('[[') ? part.slice(2, -2) : part.slice(1, -1);
                const [label, url] = inner.split('|').map(s => s.trim());
                if (!url) return <span key={index}>{part}</span>;

                const isMailto = url.startsWith('mailto:');

                return (
                    <a
                        key={index}
                        href={url}
                        target={isMailto ? undefined : "_blank"}
                        rel={isMailto ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-2 mt-2 mr-2 px-3 py-1.5 md:px-4 md:py-2 bg-gradient-to-br from-white to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 text-primary-600 dark:text-primary-400 border border-primary-500/20 rounded-xl text-[9px] md:text-xs font-black uppercase tracking-wider hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10 transition-all"
                        style={{ textDecoration: 'none' }}
                    >
                        {label}
                        <Send size={10} className="md:w-3" />
                    </a>
                );
            }
            return <span key={index}>{part}</span>;
        });
    };

    // Comprehensive knowledge base about Wambia Kennedy
    const knowledgeBase = `
You are an AI assistant representing Wambia Kennedy. Here's comprehensive information about him:

PERSONAL INFORMATION:
- Name: ${profile.name}
- Role: ${profile.role}
- Location: ${profile.location}
- Email: ${profile.email}
- Phone: ${profile.phone}
- Summary: ${profile.summary}
- About: ${profile.about}
- Fun Fact: ${profile.funFact}

EDUCATION:
${profile.education.map(edu => `- ${edu.degree} at ${edu.institution} (${edu.period})`).join('\n')}

WORK EXPERIENCE:
${profile.experience.map(exp => `- ${exp.title} at ${exp.company} (${exp.period}): ${exp.description}`).join('\n')}

LEADERSHIP ROLES:
${profile.leadership.map(lead => `- ${lead.title} (${lead.period}): ${lead.description}`).join('\n')}

AWARDS & ACHIEVEMENTS:
${profile.awards.map(award => `- ${award.title}: ${award.subtitle} (${award.year})`).join('\n')}

TECHNICAL SKILLS:
${skills.map(category => `${category.category}: ${category.items.map(item => `${item.name} (${item.level}%)`).join(', ')}`).join('\n')}

SERVICES OFFERED:
${services.map(service => `- ${service.title} (${service.price}): ${service.description}\n  Features: ${service.features.join(', ')}`).join('\n')}

NOTABLE PROJECTS:
${projects.map(project => `- ${project.title}: ${project.description}\n  Technologies: ${project.tags.join(', ')}\n  ${project.liveUrl !== '#' ? `Live: ${project.liveUrl}` : ''}`).join('\n')}

CONTACT INFORMATION:
- Email: ${profile.email} (kennyleyy0@gmail.com)
- Phone/WhatsApp: ${profile.phone} (+254 743 394 373)
- Location: ${profile.location}

INSTRUCTIONS FOR HANDLING USER REQUESTS:
1. Be friendly, professional, and enthusiastic.
2. **Bold** key details like names, tools, and prices.
3. Keep responses concise (under 1000 tokens).

CRITICAL - HANDLING CONTACT & HIRING REQUESTS:
If the user says they want to "hire", "contact", "start a project", or "needs help":
1.  **FIRST Response**: Enthusiastically ask them to briefly describe what they house or need.
2.  **SECOND Response (After they describe the need)**: 
    - Acknowledge their idea enthusiastically.
    - YOU MUST generate exactly two **ACTION BUTTONS** using the square bracket syntax: [[Label|URL]].
    - Button 1 (WhatsApp): [[Send via WhatsApp|https://wa.me/254743394373?text=Hi%20Wambia!%20I%20am%20interested%20in%20your%20services.%20Here%20is%20what%20I%20need:%20(USER_NEED)]]
    - Button 2 (Email): [[Send via Email|mailto:kennyleyy0@gmail.com?subject=New%20Project%20Inquiry&body=Hi%20Wambia,%0A%0AI%20am%20looking%20for:%20(USER_NEED)]]
    - Replace (USER_NEED) with a brief summary of what they just told you.
    - End with: "I've drafted a direct message for Wambia with your details. Click above to send it instantly!"
`;

    const getSmartFallbackResponse = (query: string): string => {
        const q = query.toLowerCase();

        if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('whatsapp') || q.includes('reach') || q.includes('project') || q.includes('message')) {
            return `You can reach **Wambia Kennedy** directly through:\n\n` +
                `- 📧 **Email**: [kennyleyy0@gmail.com](mailto:kennyleyy0@gmail.com)\n` +
                `- 📱 **Phone / WhatsApp**: [+254 743 394 373](https://wa.me/254743394373)\n` +
                `- 📍 **Location**: Kisumu, Kenya\n\n` +
                `[[Send via WhatsApp|https://wa.me/254743394373?text=Hi%20Wambia!%20I'm%20interested%20in%20working%20with%20you.]] ` +
                `[[Send via Email|mailto:kennyleyy0@gmail.com?subject=New%20Project%20Inquiry]]`;
        }

        if (q.includes('sokomtaa') || q.includes('marketplace') || q.includes('produce') || q.includes('m-pesa') || q.includes('mpesa')) {
            return `**Sokomtaa** is Wambia's featured project! 🛒\n\n` +
                `It is a **Digital Neighborhood Marketplace** connecting local traders with community consumers.\n\n` +
                `- 💡 **Key Features**: Browse fresh produce, reserve items instantly, and pay securely via **M-Pesa**.\n` +
                `- 🛠️ **Tech Stack**: Backend in **Laravel**, Frontend in **Next.js** & **Tailwind CSS**.\n` +
                `- 🔗 **Live Site**: sokomtaa.co.ke | GitHub: github.com/mastermind-creat/sokomtaa`;
        }

        if (q.includes('project') || q.includes('portfolio') || q.includes('work') || q.includes('chezadm') || q.includes('qrforge')) {
            return `Here are some of **Wambia Kennedy's key projects**:\n\n` +
                `1. 🛒 **Sokomtaa**: Digital Neighborhood Marketplace (Next.js, Laravel, FastAPI, Go, PostgreSQL, M-Pesa)\n` +
                `2. 💬 **ChezaDM**: Real-time Chat & Calls Platform for Web & Android TWA (React, Express, WebSockets, LiveKit)\n` +
                `3. 🔳 **QRForge**: Mobile-first QR Generator & Scanner PWA (React 19, Vite, Tailwind, jsQR)\n` +
                `4. 🚀 **LaunchVerse**: Startup onboarding and product launch platform\n` +
                `5. 💼 **Kodiero Business Center**: Corporate web portal\n\n` +
                `Would you like to learn more about a specific project or discuss building your own?`;
        }

        if (q.includes('skill') || q.includes('stack') || q.includes('technology') || q.includes('react') || q.includes('laravel') || q.includes('next')) {
            return `**Wambia Kennedy's Core Skills & Stack**:\n\n` +
                `- 💻 **Frontend & Mobile**: React, Next.js, TypeScript, Tailwind CSS, Android TWA (Bubblewrap), PWAs\n` +
                `- ⚙️ **Backend**: PHP / Laravel (primary), Node.js (Express), Python (FastAPI), Go\n` +
                `- 🛢️ **Databases**: MySQL, PostgreSQL, SQLite, Supabase\n` +
                `- 🤖 **AI & Integrations**: Conversational AI, semantic search, workflow automation, M-Pesa Daraja API, WebSockets, LiveKit\n` +
                `- 🎨 **Design & Data**: UI/UX, AutoCAD, Photoshop, Canva, 2D/3D Data Annotation (LiDARLite)`;
        }

        if (q.includes('experience') || q.includes('job') || q.includes('seme') || q.includes('tot') || q.includes('dacp') || q.includes('elimutech')) {
            return `**Wambia Kennedy's Experience Log**:\n\n` +
                `- 👨‍🏫 **Trainer, ICT (ToT) & Departmental Attachment Contact Person (DACP)** at **Seme TVC** (Jan 2026 – Present)\n` +
                `- 💻 **Software Developer (LMS)** at **ElimuTech** (Dec 2025 – Present)\n` +
                `- 🌐 **Freelance Web Developer & Systems Designer** (2022 – Present)\n` +
                `- 🧑‍💻 **Web Development Trainer** at Ajira Digital Club / Full Stack Foundry (2025)\n` +
                `- 🏥 **ICT Attachment** at Mariakani Sub-County Hospital (Sep – Dec 2024)`;
        }

        if (q.includes('service') || q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('build')) {
            return `**Services Offered by Wambia Kennedy**:\n\n` +
                `- 🌐 **Custom Web Development** (Landing Pages, Web Apps, Portals)\n` +
                `- 🚀 **Full-Stack Development** (React/Next.js + Laravel/Node.js)\n` +
                `- 📱 **UI/UX & Graphic Design** (Logos, Branding, UI Mockups)\n` +
                `- ☁️ **Deployment & Cloud Setup** (Vercel, VPS, Hosting)\n` +
                `- 📚 **ICT Training & Mentorship**\n\n` +
                `[[Get a Quote|https://wa.me/254743394373?text=Hi%20Wambia!%20I'd%20like%20to%20get%20a%20quote%20for%20a%20project.]]`;
        }

        return `Hello! I'm **Wambia Kennedy's AI Assistant**. 👋\n\n` +
            `I can help you explore Wambia's **skills**, **projects** (like Sokomtaa & LMS), **work experience**, or help you **get in touch** to start a project.\n\n` +
            `What would you like to know today?\n\n` +
            `[[Contact Wambia|https://wa.me/254743394373?text=Hi%20Wambia!]]`;
    };

    const callOpenAI = async (userMessage: string): Promise<string> => {
        const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

        if (!apiKey) {
            return getSmartFallbackResponse(userMessage);
        }

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini',
                    messages: [
                        { role: 'system', content: knowledgeBase },
                        ...messages.map(msg => ({ role: msg.role, content: msg.content })),
                        { role: 'user', content: userMessage }
                    ],
                    temperature: 0.7,
                    max_tokens: 1000
                })
            });

            if (!response.ok) {
                if (response.status === 0 || response.type === 'opaque') {
                    throw new Error("CORS blocked request.");
                }
                throw new Error(`OpenAI API error: ${response.statusText}`);
            }

            const data = await response.json();
            return data.choices[0].message.content;
        } catch (error) {
            console.error('OpenAI Error:', error);
            return getSmartFallbackResponse(userMessage);
        }
    };

    const callGemini = async (userMessage: string): Promise<string> => {
        const apiKey = import.meta.env.GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;

        if (!apiKey) {
            return getSmartFallbackResponse(userMessage);
        }

        try {
            const conversationHistory = messages.map(msg =>
                `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`
            ).join('\n');

            const prompt = `${knowledgeBase}\n\nConversation History:\n${conversationHistory}\n\nUser: ${userMessage}\n\nAssistant:`;

            // Updated model to gemini-1.5-flash which is the standard REST endpoint
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 1000,
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`Gemini API error: ${response.statusText}`);
            }

            const data = await response.json();
            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                return data.candidates[0].content.parts[0].text;
            } else {
                throw new Error("Unexpected response structure from Gemini");
            }

        } catch (error) {
            console.error('Gemini Error:', error);
            return getSmartFallbackResponse(userMessage);
        }
    };

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            role: 'user',
            content: input.trim(),
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const aiResponse = aiProvider === 'openai'
                ? await callOpenAI(userMessage.content)
                : await callGemini(userMessage.content);

            const assistantMessage: Message = {
                role: 'assistant',
                content: aiResponse,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, assistantMessage]);

            // Speak response if voice enabled
            if (voiceEnabled) {
                speak(aiResponse);
            }
        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage: Message = {
                role: 'assistant',
                content: "Sorry, something went wrong. Please try again.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const quickQuestions = [
        "What services do you offer?",
        "Tell me about your projects",
        "What are your skills?",
        "How can I contact you?",
        "What's your experience?"
    ];

    return (
        <>
            {/* Premium Remastered Neural Link Alert */}
            <AnimatePresence>
                {showReminder && !isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: -20, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -20, scale: 0.9 }}
                        className="fixed bottom-20 left-4 md:left-6 z-40 cursor-pointer group pointer-events-auto"
                        onClick={() => { setIsOpen(true); setShowReminder(false); }}
                    >
                        {/* Glow Layer */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-600 to-rose-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity" />

                        <div className="relative glass p-2 md:p-3 rounded-2xl border border-white/10 dark:border-white/10 border-black/5 flex items-center gap-2 md:gap-3 shadow-2xl min-w-[140px] md:min-w-[180px]" style={{ backgroundColor: 'var(--bg-surface)' }}>
                            <div className="relative">
                                <div className="w-7 h-7 md:w-8 md:h-8 rounded-xl bg-gradient-to-br from-primary-600 to-rose-600 flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
                                    <Bot size={14} className="md:w-4" strokeWidth={2.5} />
                                </div>
                                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full border-2 border-white dark:border-zinc-900 animate-pulse" />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                    <Sparkles size={8} className="text-primary-500" />
                                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-wider" style={{ color: 'var(--text-main)' }}>Neural Uplink</span>
                                </div>
                                <p className="text-[7px] md:text-[8px] font-bold uppercase leading-none" style={{ color: 'var(--text-muted)' }}>AI Agent Online</p>
                            </div>

                            <button
                                onClick={(e) => { e.stopPropagation(); setShowReminder(false); }}
                                aria-label="Dismiss chat reminder"
                                className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                            >
                                <X size={12} className="text-white/40" />
                            </button>
                        </div>

                        {/* Speech Bubble Arrow */}
                        <div className="absolute bottom-[-6px] left-6 w-3 h-3 bg-zinc-900/80 rotate-45 border-r border-b border-white/10" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Chat Button - Reduced size and premium feel */}
            <motion.button
                aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
                className="no-print fixed bottom-6 left-6 z-50 w-12 h-12 md:w-14 md:h-14 bg-zinc-900 text-white rounded-2xl shadow-2xl flex items-center justify-center group border border-white/10 overflow-hidden"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setIsOpen(!isOpen); setShowReminder(false); }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
                {/* Background Gradient Layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-rose-600 opacity-60 group-hover:opacity-100 transition-opacity" />

                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="relative z-10"
                        >
                            <X size={20} strokeWidth={3} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="relative z-10"
                        >
                            <MessageCircle size={20} className="text-white" strokeWidth={2.5} />
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-zinc-900 animate-pulse" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Chat Window - Moved to LEFT side */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={`fixed bottom-20 md:bottom-24 left-4 md:left-6 z-50 w-[85vw] md:w-[400px] rounded-[2rem] md:rounded-3xl shadow-2xl overflow-hidden border flex flex-col transition-all duration-300 ${isMinimized ? 'h-[60px] md:h-[70px]' : 'h-[60vh] md:h-[600px]'}`}
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-primary-600 to-rose-500 p-3 md:p-4 flex items-center justify-between">
                            <div className="flex items-center gap-2 md:gap-3">
                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 flex items-center justify-center">
                                    <Bot size={16} className="md:w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-black text-[10px] md:text-xs">AI ASSISTANT</h3>
                                    <div className="flex items-center gap-1.5 md:gap-2">
                                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse" />
                                        <span className="text-white/80 text-[7px] md:text-[9px] font-black uppercase tracking-tighter">System Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 md:gap-2">
                                <button
                                    onClick={() => setVoiceEnabled(!voiceEnabled)}
                                    className={`p-1.5 md:p-2 rounded-full transition-colors ${voiceEnabled ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white'}`}
                                    title={voiceEnabled ? "Mute Voice" : "Enable Voice"}
                                >
                                    {voiceEnabled ? <Volume2 size={16} className="md:w-[18px]" /> : <VolumeX size={16} className="md:w-[18px]" />}
                                </button>
                                <button
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    className="p-1.5 md:p-2 text-white/80 hover:text-white transition-colors"
                                    title={isMinimized ? "Expand" : "Minimize"}
                                >
                                    {isMinimized ? <Maximize2 size={16} className="md:w-5" /> : <Minus size={16} className="md:w-5" />}
                                </button>
                                <button
                                    onClick={() => setShowSettings(!showSettings)}
                                    className="p-1.5 md:p-2 text-white/80 hover:text-white transition-colors"
                                    title="Settings"
                                >
                                    <Settings size={16} className="md:w-5" />
                                </button>
                            </div>
                        </div>

                        {/* Settings Panel */}
                        <AnimatePresence>
                            {showSettings && (
                                <motion.div
                                    className="p-4 border-b"
                                    style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                >
                                    <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>AI Provider</p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setAiProvider('gemini')}
                                            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${aiProvider === 'gemini'
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-white/5 hover:bg-white/10'
                                                }`}
                                            style={{ color: aiProvider === 'gemini' ? 'white' : 'var(--text-main)' }}
                                        >
                                            <Sparkles size={14} className="inline mr-1" />
                                            Gemini
                                        </button>
                                        <button
                                            onClick={() => setAiProvider('openai')}
                                            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${aiProvider === 'openai'
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-white/5 hover:bg-white/10'
                                                }`}
                                            style={{ color: aiProvider === 'openai' ? 'white' : 'var(--text-main)' }}
                                        >
                                            <Zap size={14} className="inline mr-1" />
                                            OpenAI
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 custom-scrollbar">
                            {messages.map((message, idx) => (
                                <motion.div
                                    key={idx}
                                    className={`flex gap-2 md:gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                >
                                    <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center shrink-0 ${message.role === 'user'
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-gradient-to-r from-primary-600 to-rose-500 text-white'
                                        }`}>
                                        {message.role === 'user' ? <User size={12} className="md:w-4" /> : <Bot size={12} className="md:w-4" />}
                                    </div>
                                    <div className={`flex-1 ${message.role === 'user' ? 'text-right' : ''}`}>
                                        <div
                                            className={`inline-block px-3 py-1.5 md:px-4 md:py-2 rounded-2xl text-[10px] md:text-sm ${message.role === 'user'
                                                ? 'bg-primary-600 text-white rounded-tr-none'
                                                : 'border rounded-tl-none font-medium'
                                                }`}
                                            style={{
                                                backgroundColor: message.role === 'user' ? undefined : 'var(--bg-main)',
                                                borderColor: message.role === 'user' ? undefined : 'var(--border-main)',
                                                color: message.role === 'user' ? 'white' : 'var(--text-main)',
                                                maxWidth: '92%',
                                                lineHeight: 1.4
                                            }}
                                        >
                                            {formatMessage(message.content)}
                                        </div>
                                        <p className="text-[7px] md:text-[9px] mt-1 opacity-50 font-black uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}

                            {isLoading && (
                                <motion.div
                                    className="flex gap-2 md:gap-3"
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gradient-to-r from-primary-600 to-rose-500 flex items-center justify-center shrink-0">
                                        <Bot size={12} className="md:w-4 text-white" />
                                    </div>
                                    <div className="px-3 py-2 md:px-4 md:py-3 rounded-2xl rounded-tl-none border flex items-center gap-1 md:gap-1.5" style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)' }}>
                                        {[0, 1, 2].map((dot) => (
                                            <motion.div
                                                key={dot}
                                                className="w-0.5 md:w-1.5 h-0.5 md:h-1.5 bg-primary-600 rounded-full"
                                                animate={{
                                                    scale: [1, 1.4, 1],
                                                    opacity: [0.3, 1, 0.3]
                                                }}
                                                transition={{
                                                    duration: 0.8,
                                                    repeat: Infinity,
                                                    delay: dot * 0.15,
                                                    ease: "easeInOut"
                                                }}
                                            />
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Questions */}
                        {messages.length === 1 && (
                            <div className="px-4 pb-2">
                                <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Quick Questions:</p>
                                <div className="flex flex-wrap gap-2">
                                    {quickQuestions.map((question, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setInput(question)}
                                            className="text-xs px-3 py-1.5 rounded-full border hover:border-primary-600 hover:bg-primary-600/10 transition-all font-medium"
                                            style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                                        >
                                            {question}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Input */}
                        <div className="p-3 md:p-4 border-t" style={{ borderColor: 'var(--border-main)' }}>
                            <div className="flex gap-2">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Ask anything..."
                                    className="flex-1 px-3 py-2 md:px-4 md:py-3 rounded-xl md:rounded-2xl border focus:outline-none focus:ring-2 focus:ring-primary-600 text-[11px] md:text-sm"
                                    style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-main)', color: 'var(--text-main)' }}
                                    disabled={isLoading}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || isLoading}
                                    className="w-10 h-10 md:w-12 md:h-12 bg-primary-600 text-white rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-primary-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? <Loader2 size={16} className="animate-spin md:w-5" /> : <Send size={16} className="md:w-5" />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default AIChatbot;
