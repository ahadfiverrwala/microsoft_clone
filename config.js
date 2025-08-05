// Configuration file for Microsoft Copilot Clone
// Modify these settings to customize your AI assistant

const CONFIG = {
    // AI API Configuration
    AI: {
        // Set to true to use real AI API, false for fallback responses
        useRealAPI: true,
        
        // Gemini API Configuration (Primary)
        gemini: {
            apiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent',
            apiKey: 'AIzaSyDY_FXFTL1rHwdyO3aV0PH0qm4ZvhVR3hU',
            model: 'gemini-1.5-pro',
            maxTokens: 1000,
            temperature: 0.7
        },
        
        // Hugging Face API Configuration (Backup)
        huggingFace: {
            apiUrl: 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
            apiKey: 'hf_xxx', // Replace with your actual API key
            model: 'microsoft/DialoGPT-medium'
        },
        
        // Alternative AI APIs (for future use)
        openAI: {
            apiUrl: 'https://api.openai.com/v1/chat/completions',
            apiKey: 'sk-xxx', // Replace with your OpenAI API key
            model: 'gpt-3.5-turbo'
        },
        
        // Response settings
        maxLength: 150,
        temperature: 0.7,
        doSample: true
    },
    
    // UI Configuration
    UI: {
        // Theme colors
        colors: {
            primary: '#667eea',
            secondary: '#764ba2',
            background: '#1a1a2e',
            surface: 'rgba(255, 255, 255, 0.05)',
            text: '#ffffff',
            textSecondary: '#a0a0a0'
        },
        
        // Animation settings
        animations: {
            enabled: true,
            duration: 300,
            easing: 'ease'
        },
        
        // Chat settings
        chat: {
            maxMessages: 100,
            autoScroll: true,
            typingIndicator: true
        }
    },
    
    // Features Configuration
    features: {
        voiceRecognition: true,
        fileUpload: false,
        keyboardShortcuts: true,
        notifications: true,
        history: true,
        savedResponses: true,
        quickResponses: true
    },
    
    // Quick Response Templates
    quickResponses: [
        {
            text: "Hello! How can I help you today?",
            category: "greeting"
        },
        {
            text: "I'd be happy to assist you with that.",
            category: "general"
        },
        {
            text: "Let me think about that for a moment.",
            category: "thinking"
        },
        {
            text: "That's an interesting question!",
            category: "engagement"
        },
        {
            text: "Could you provide more details?",
            category: "clarification"
        },
        {
            text: "I understand. Let me help you with that.",
            category: "support"
        }
    ],
    
    // Action Button Templates
    actionButtons: [
        {
            text: "Create an image",
            icon: "image",
            prompt: "Create an image",
            category: "creative"
        },
        {
            text: "Improve writing",
            icon: "edit",
            prompt: "Improve writing",
            category: "writing"
        },
        {
            text: "Write a first draft",
            icon: "file-alt",
            prompt: "Write a first draft",
            category: "writing"
        },
        {
            text: "Get advice",
            icon: "lightbulb",
            prompt: "Get advice",
            category: "help"
        },
        {
            text: "Say it with care",
            icon: "heart",
            prompt: "Say it with care",
            category: "communication"
        },
        {
            text: "Write a script",
            icon: "film",
            prompt: "Write a script",
            category: "creative"
        },
        {
            text: "Predict the future",
            icon: "crystal-ball",
            prompt: "Predict the future",
            category: "fun"
        },
        {
            text: "Draft a text",
            icon: "sms",
            prompt: "Draft a text",
            category: "communication"
        }
    ],
    
    // Fallback Responses (when AI API is not available)
    fallbackResponses: [
        "That's an interesting question! Let me think about that.",
        "I understand what you're asking. Here's what I can tell you...",
        "Great question! Based on what I know, I would suggest...",
        "I'd be happy to help you with that. Here's my perspective...",
        "That's a thoughtful inquiry. Let me provide some insights...",
        "I appreciate you asking that. Here's what I think...",
        "Interesting point! Let me share my thoughts on this...",
        "I'm here to help! Here's what I can offer...",
        "That's a great topic to explore. Let me break it down...",
        "I understand your question. Here's my take on it...",
        "That's something worth discussing. Here's my perspective...",
        "I'm glad you brought that up. Let me share some thoughts...",
        "That's an excellent question. Here's what I can tell you...",
        "I appreciate your curiosity. Let me provide some guidance...",
        "That's a complex topic. Let me help you understand it better..."
    ],
    
    // Keyboard Shortcuts
    shortcuts: {
        sendMessage: ['Enter', 'Ctrl+Enter', 'Cmd+Enter'],
        showHistory: ['Ctrl+H', 'Cmd+H'],
        showSavedResponses: ['Ctrl+S', 'Cmd+S'],
        closeModals: ['Escape'],
        voiceInput: ['Ctrl+Shift+V', 'Cmd+Shift+V']
    },
    
    // Local Storage Keys
    storage: {
        chatHistory: 'copilot_chat_history',
        savedResponses: 'copilot_saved_responses',
        settings: 'copilot_settings'
    },
    
    // Notification Settings
    notifications: {
        duration: 3000,
        position: 'top-right',
        animation: 'slide'
    }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
} 