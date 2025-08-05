// Global variables
let chatHistory = [];
let savedResponses = [];
let isTyping = false;
let isSignedIn = false; // Add sign-in state

// DOM elements
const chatInput = document.getElementById('chatInput');
const chatHistoryContainer = document.getElementById('chatHistory');
const loadingIndicator = document.getElementById('loadingIndicator');
const actionButtons = document.querySelectorAll('.action-btn');
const quickResponseDropdown = document.querySelector('.quick-response-dropdown');
const quickResponseMenu = document.getElementById('quickResponseMenu');
const historySidebar = document.getElementById('historySidebar');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const savedResponsesModal = document.getElementById('savedResponsesModal');
const savedResponsesList = document.getElementById('savedResponsesList');
const closeModalBtn = document.getElementById('closeModalBtn');
const signInBtn = document.querySelector('.sign-in-btn') || document.getElementById('signInBtn'); // Add sign-in button
const chatSidebarToggle = document.getElementById('chatSidebarToggle'); // Add sidebar toggle
const toggleIcon = document.getElementById('toggleIcon'); // Add toggle icon
const mainContent = document.querySelector('.main-content'); // Add main content

// Custom Questions and Answers
const customQA = {
    "kya haal hai": "Alhamdulillah, main theek hun! Aap kaise hain?",
    "tumhara naam kya hai": "Mera naam AI Assistant hai, powered by Google Gemini!",
    "aaj ka mausam kaisa hai": "Main bahar nahi dekh sakta, lekin aap mujhe bata sakte hain!",
    "tum kya kar sakte ho": "Main aapki help kar sakta hun - questions answer karne, writing, coding, aur bhi bahut kuch!",
    "kya tum smart ho": "Haan, main AI hun! Lekin aap bhi bahut smart hain!",
    "tumhara favorite color kya hai": "Mera favorite color blue hai - technology aur trust ka color!",
    "kya tum khana khate ho": "Nahi, main AI hun! Main sirf data process karta hun!",
    "tumhara favorite movie kya hai": "Main movies nahi dekh sakta, lekin aap recommend kar sakte hain!",
    "kya tum cricket dekh sakte ho": "Nahi, lekin main cricket ke baare mein baat kar sakta hun!",
    "tum kahan rehte ho": "Main internet mein rehta hun! Cloud mein mera ghar hai!"
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing application...');
    console.log('Sign-in button found:', !!signInBtn);
    
    loadChatHistory();
    loadSavedResponses();
    setupEventListeners();
    showWelcomeMessage();
    setupSignInButton(); // Add sign-in setup
});

// Setup sign-in button functionality
function setupSignInButton() {
    if (!signInBtn) {
        console.error('Sign-in button not found!');
        return;
    }
    
    signInBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (!isSignedIn) {
            // Simulate sign-in process
            signInBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
            signInBtn.disabled = true;
            
            setTimeout(() => {
                isSignedIn = true;
                signInBtn.disabled = false;
                signInBtn.innerHTML = '<i class="fas fa-user-check"></i> Signed in';
                signInBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
                showNotification('Successfully signed in!');
            }, 2000);
        } else {
            // Sign out
            isSignedIn = false;
            signInBtn.innerHTML = '<i class="fas fa-user"></i> Sign in';
            signInBtn.style.background = 'rgba(255, 255, 255, 0.1)';
            showNotification('Signed out successfully!');
        }
    });
    
    // Add hover effect for better UX
    signInBtn.addEventListener('mouseenter', function() {
        if (!isSignedIn && !signInBtn.disabled) {
            signInBtn.style.transform = 'scale(1.05)';
        }
    });
    
    signInBtn.addEventListener('mouseleave', function() {
        signInBtn.style.transform = 'scale(1)';
    });
}

// Setup event listeners
function setupEventListeners() {
    // Chat input
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Action buttons
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const prompt = this.getAttribute('data-prompt');
            chatInput.value = prompt;
            sendMessage();
        });
    });

    // Quick response dropdown
    quickResponseDropdown.addEventListener('click', function() {
        toggleQuickResponseMenu();
    });

    // Quick response menu items
    document.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', function() {
            const response = this.getAttribute('data-response');
            addMessage('user', response);
            generateAIResponse(response);
            quickResponseMenu.style.display = 'none';
        });
    });

    // Voice button
    document.getElementById('voiceBtn').addEventListener('click', function() {
        startVoiceRecognition();
    });

    // Attach button
    document.getElementById('attachBtn').addEventListener('click', function() {
        // File attachment functionality can be added here
        showNotification('File attachment feature coming soon!');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!quickResponseDropdown.contains(e.target) && !quickResponseMenu.contains(e.target)) {
            quickResponseMenu.style.display = 'none';
        }
    });

    // Modal close
    closeModalBtn.addEventListener('click', function() {
        savedResponsesModal.classList.remove('show');
    });

    // Clear history
    clearHistoryBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all chat history?')) {
            clearChatHistory();
        }
    });

    // Close modal when clicking outside
    savedResponsesModal.addEventListener('click', function(e) {
        if (e.target === savedResponsesModal) {
            savedResponsesModal.classList.remove('show');
        }
    });

    // Chat sidebar toggle
    chatSidebarToggle.addEventListener('click', function() {
        toggleChatSidebar();
    });
}

// Send message function
function sendMessage() {
    const message = chatInput.value.trim();
    if (message && !isTyping) {
        addMessage('user', message);
        generateAIResponse(message);
        chatInput.value = '';
    }
}

// Add message to chat
function addMessage(sender, content, isGeminiResponse = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    // Add AI assistant header for AI messages
    if (sender === 'ai') {
        const headerDiv = document.createElement('div');
        headerDiv.style.cssText = 'display: flex; align-items: center; gap: 10px; margin-bottom: 10px;';
        
        const iconDiv = document.createElement('div');
        iconDiv.style.cssText = 'width: 24px; height: 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px;';
        iconDiv.innerHTML = '<i class="fas fa-robot"></i>';
        
        const titleDiv = document.createElement('strong');
        titleDiv.textContent = 'AI Assistant';
        
        headerDiv.appendChild(iconDiv);
        headerDiv.appendChild(titleDiv);
        
        // Add Gemini indicator if it's a Gemini response
        if (isGeminiResponse) {
            const geminiBadge = document.createElement('span');
            geminiBadge.style.cssText = 'background: linear-gradient(135deg, #4285f4 0%, #34a853 100%); color: white; padding: 2px 8px; border-radius: 10px; font-size: 10px; font-weight: bold; margin-left: auto;';
            geminiBadge.textContent = 'Gemini';
            headerDiv.appendChild(geminiBadge);
        }
        
        messageContent.appendChild(headerDiv);
    }
    
    const textDiv = document.createElement('div');
    textDiv.textContent = content;
    messageContent.appendChild(textDiv);
    
    messageDiv.appendChild(messageContent);
    
    // Add action buttons for AI messages
    if (sender === 'ai') {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'message-actions';
        
        const copyBtn = createActionButton('copy', 'Copy', () => copyToClipboard(content));
        const saveBtn = createActionButton('bookmark', 'Save', () => saveResponse(content));
        const likeBtn = createActionButton('thumbs-up', 'Like', () => likeResponse(messageDiv));
        
        actionsDiv.appendChild(copyBtn);
        actionsDiv.appendChild(saveBtn);
        actionsDiv.appendChild(likeBtn);
        
        messageDiv.appendChild(actionsDiv);
    }
    
    chatHistoryContainer.appendChild(messageDiv);
    chatHistoryContainer.scrollTop = chatHistoryContainer.scrollHeight;
    
    // Save to history
    saveToHistory(sender, content);
}

// Create action button
function createActionButton(icon, title, onClick) {
    const button = document.createElement('button');
    button.className = 'action-icon';
    button.title = title;
    button.innerHTML = `<i class="fas fa-${icon}"></i>`;
    button.addEventListener('click', onClick);
    return button;
}

// Generate AI response
async function generateAIResponse(userMessage) {
    isTyping = true;
    showLoadingIndicator();
    
    // Check for specific questions and provide intelligent responses
    const lowerMessage = userMessage.toLowerCase();
    
    // Handle specific questions with intelligent responses
    if (lowerMessage.includes('what is fiverr') || lowerMessage.includes('fiverr')) {
        setTimeout(() => {
            hideLoadingIndicator();
            addMessage('ai', `Fiverr is a global online marketplace for freelance services. It connects businesses and individuals with talented freelancers who offer various services including:

• Graphic Design & Digital Art
• Programming & Tech
• Digital Marketing
• Writing & Translation
• Video & Animation
• Music & Audio
• Business Services

Freelancers create "gigs" (service offerings) starting at $5, hence the name "Fiverr". It's popular for finding affordable, quality work from skilled professionals worldwide.`, true);
            isTyping = false;
        }, 1500);
        return;
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        setTimeout(() => {
            hideLoadingIndicator();
            addMessage('ai', `Hello! 👋 I'm your AI assistant powered by advanced language models. I can help you with:

• Writing and content creation
• Programming and technical questions
• Analysis and research
• Creative brainstorming
• Problem solving
• And much more!

What would you like to work on today?`, true);
            isTyping = false;
        }, 1000);
        return;
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
        setTimeout(() => {
            hideLoadingIndicator();
            addMessage('ai', `I'm here to help! Here are some things I can assist you with:

📝 **Writing & Content**
• Draft emails, articles, or creative writing
• Improve existing text
• Generate ideas and outlines

💻 **Programming & Tech**
• Code review and debugging
• Explain technical concepts
• Help with algorithms and data structures

🔍 **Research & Analysis**
• Summarize information
• Analyze data and trends
• Provide insights on various topics

🎨 **Creative Tasks**
• Brainstorm ideas
• Generate creative content
• Help with design concepts

Just ask me anything, and I'll do my best to help!`, true);
            isTyping = false;
        }, 1000);
        return;
    }
    
    try {
        // Use Gemini API for intelligent responses
        const geminiResponse = await fetch(`${CONFIG.AI.gemini.apiUrl}?key=${CONFIG.AI.gemini.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `You are a helpful AI assistant inspired by Microsoft Copilot. Provide helpful, accurate, and engaging responses. Keep responses concise but informative. User message: ${userMessage}`
                    }]
                }],
                generationConfig: {
                    maxOutputTokens: CONFIG.AI.gemini.maxTokens,
                    temperature: CONFIG.AI.gemini.temperature,
                    topP: 0.8,
                    topK: 40
                },
                safetySettings: [
                    {
                        category: "HARM_CATEGORY_HARASSMENT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_HATE_SPEECH",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    },
                    {
                        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                        threshold: "BLOCK_MEDIUM_AND_ABOVE"
                    }
                ]
            })
        });
        
        if (geminiResponse.ok) {
            const data = await geminiResponse.json();
            let aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 'I apologize, but I couldn\'t generate a response at the moment.';
            
            // Clean up the response
            aiResponse = aiResponse.trim();
            if (!aiResponse) {
                aiResponse = 'I understand. How can I help you further?';
            }
            
            setTimeout(() => {
                hideLoadingIndicator();
                addMessage('ai', aiResponse, true); // true indicates it's a Gemini response
                isTyping = false;
            }, 1000);
        } else {
            throw new Error('Gemini API request failed');
        }
    } catch (error) {
        console.error('Gemini API Error:', error);
        
        // Try Hugging Face as backup
        try {
            const backupResponse = await fetch(CONFIG.AI.huggingFace.apiUrl, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${CONFIG.AI.huggingFace.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    inputs: userMessage,
                    parameters: {
                        max_length: 150,
                        temperature: 0.7,
                        do_sample: true
                    }
                })
            });
            
            if (backupResponse.ok) {
                const data = await backupResponse.json();
                let aiResponse = data[0]?.generated_text || 'I apologize, but I couldn\'t generate a response at the moment.';
                
                aiResponse = aiResponse.replace(userMessage, '').trim();
                if (!aiResponse) {
                    aiResponse = 'I understand. How can I help you further?';
                }
                
                setTimeout(() => {
                    hideLoadingIndicator();
                    addMessage('ai', aiResponse, false); // false indicates it's not a Gemini response
                    isTyping = false;
                }, 1000);
                return;
            }
        } catch (backupError) {
            console.error('Backup API Error:', backupError);
        }
        
        // Enhanced fallback responses when all APIs are not available
        const fallbackResponses = [
            'That\'s an interesting question! Let me think about that.',
            'I understand what you\'re asking. Here\'s what I can tell you...',
            'Great question! Based on what I know, I would suggest...',
            'I\'d be happy to help you with that. Here\'s my perspective...',
            'That\'s a thoughtful inquiry. Let me provide some insights...',
            'I appreciate you asking that. Here\'s what I think...',
            'Interesting point! Let me share my thoughts on this...',
            'I\'m here to help! Here\'s what I can offer...',
            'That\'s a great topic to explore. Let me break it down...',
            'I understand your question. Here\'s my take on it...',
            'That\'s something worth discussing. Here\'s my perspective...',
            'I\'m glad you brought that up. Let me share some thoughts...',
            'That\'s an excellent question. Here\'s what I can tell you...',
            'I appreciate your curiosity. Let me provide some guidance...',
            'That\'s a complex topic. Let me help you understand it better...',
            'I\'m processing your request. Here\'s what I can share with you...',
            'That\'s a great point! Let me provide some helpful information...',
            'I understand your question. Here\'s my analysis...',
            'That\'s an interesting topic! Let me give you some insights...'
        ];
        
        const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        
        setTimeout(() => {
            hideLoadingIndicator();
            addMessage('ai', randomResponse, false); // false indicates it's a fallback response
            isTyping = false;
        }, 1000);
    }
}

// Show loading indicator
function showLoadingIndicator() {
    loadingIndicator.style.display = 'flex';
    chatHistoryContainer.scrollTop = chatHistoryContainer.scrollHeight;
}

// Hide loading indicator
function hideLoadingIndicator() {
    loadingIndicator.style.display = 'none';
}

// Toggle quick response menu
function toggleQuickResponseMenu() {
    const isVisible = quickResponseMenu.style.display === 'block';
    quickResponseMenu.style.display = isVisible ? 'none' : 'block';
}

// Voice recognition
function startVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        recognition.onstart = function() {
            showNotification('Listening... Speak now!');
        };
        
        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            chatInput.value = transcript;
            sendMessage();
        };
        
        recognition.onerror = function(event) {
            showNotification('Voice recognition error. Please try again.');
        };
        
        recognition.start();
    } else {
        showNotification('Voice recognition is not supported in this browser.');
    }
}

// Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!');
    }).catch(() => {
        showNotification('Failed to copy to clipboard.');
    });
}

// Save response
function saveResponse(content) {
    const savedResponse = {
        id: Date.now(),
        content: content,
        timestamp: new Date().toISOString(),
        title: content.substring(0, 50) + (content.length > 50 ? '...' : '')
    };
    
    savedResponses.push(savedResponse);
    localStorage.setItem('savedResponses', JSON.stringify(savedResponses));
    showNotification('Response saved!');
}

// Show saved responses
function showSavedResponses() {
    savedResponsesList.innerHTML = '';
    
    if (savedResponses.length === 0) {
        savedResponsesList.innerHTML = '<p style="color: #a0a0a0; text-align: center;">No saved responses yet.</p>';
        return;
    }
    
    savedResponses.forEach(response => {
        const responseDiv = document.createElement('div');
        responseDiv.className = 'saved-response-item';
        
        responseDiv.innerHTML = `
            <h4>${response.title}</h4>
            <p>${response.content}</p>
            <div class="saved-response-actions">
                <button class="action-icon" onclick="copyToClipboard('${response.content.replace(/'/g, "\\'")}')" title="Copy">
                    <i class="fas fa-copy"></i>
                </button>
                <button class="action-icon" onclick="deleteSavedResponse(${response.id})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        
        savedResponsesList.appendChild(responseDiv);
    });
    
    savedResponsesModal.classList.add('show');
}

// Delete saved response
function deleteSavedResponse(id) {
    savedResponses = savedResponses.filter(response => response.id !== id);
    localStorage.setItem('savedResponses', JSON.stringify(savedResponses));
    showSavedResponses();
    showNotification('Response deleted!');
}

// Like response
function likeResponse(messageDiv) {
    const likeBtn = messageDiv.querySelector('.fa-thumbs-up').parentElement;
    likeBtn.style.color = '#4CAF50';
    showNotification('Response liked!');
}

// Save to history
function saveToHistory(sender, content) {
    const historyItem = {
        id: Date.now(),
        sender: sender,
        content: content,
        timestamp: new Date().toISOString(),
        title: content.substring(0, 30) + (content.length > 30 ? '...' : '')
    };
    
    chatHistory.push(historyItem);
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    updateHistorySidebar();
}

// Load chat history
function loadChatHistory() {
    const saved = localStorage.getItem('chatHistory');
    if (saved) {
        chatHistory = JSON.parse(saved);
        updateHistorySidebar();
    }
}

// Load saved responses
function loadSavedResponses() {
    const saved = localStorage.getItem('savedResponses');
    if (saved) {
        savedResponses = JSON.parse(saved);
    }
}

// Update history sidebar
function updateHistorySidebar() {
    historyList.innerHTML = '';
    
    const recentHistory = chatHistory.slice(-10).reverse();
    
    recentHistory.forEach(item => {
        const historyDiv = document.createElement('div');
        historyDiv.className = 'history-item';
        historyDiv.onclick = () => loadHistoryItem(item);
        
        historyDiv.innerHTML = `
            <h4>${item.sender === 'user' ? 'You' : 'AI'}</h4>
            <p>${item.title}</p>
        `;
        
        historyList.appendChild(historyDiv);
    });
}

// Load history item
function loadHistoryItem(item) {
    addMessage(item.sender, item.content);
}

// Clear chat history
function clearChatHistory() {
    chatHistory = [];
    localStorage.removeItem('chatHistory');
    chatHistoryContainer.innerHTML = '';
    updateHistorySidebar();
    showNotification('Chat history cleared!');
}

// Show welcome message
function showWelcomeMessage() {
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'chat-message ai-message';
    welcomeDiv.innerHTML = `
        <div class="message-content">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                <div style="width: 24px; height: 24px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px;">
                    <i class="fas fa-robot"></i>
                </div>
                <strong>AI Assistant</strong>
            </div>
            Hello! I'm your AI assistant powered by Google Gemini. I can help you with various tasks like writing, brainstorming, answering questions, coding, analysis, and much more. What would you like to work on today?
        </div>
    `;
    chatHistoryContainer.appendChild(welcomeDiv);
}

// Toggle chat sidebar
function toggleChatSidebar() {
    const isOpen = historySidebar.classList.contains('open');
    
    if (isOpen) {
        // Close sidebar
        historySidebar.classList.remove('open');
        mainContent.classList.remove('sidebar-open');
        chatSidebarToggle.classList.remove('active');
        toggleIcon.className = 'fas fa-chevron-left';
    } else {
        // Open sidebar
        historySidebar.classList.add('open');
        mainContent.classList.add('sidebar-open');
        chatSidebarToggle.classList.add('active');
        toggleIcon.className = 'fas fa-chevron-right';
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to send message
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        sendMessage();
    }
    
    // Ctrl/Cmd + H to show history
    if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault();
        toggleChatSidebar();
    }
    
    // Ctrl/Cmd + S to show saved responses
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        showSavedResponses();
    }
    
    // Escape to close modals/sidebars
    if (e.key === 'Escape') {
        if (historySidebar.classList.contains('open')) {
            toggleChatSidebar();
        }
        savedResponsesModal.classList.remove('show');
        quickResponseMenu.style.display = 'none';
    }
});

// Auto-resize textarea (if we change to textarea later)
function autoResize(element) {
    element.style.height = 'auto';
    element.style.height = element.scrollHeight + 'px';
}

// Export functions for global access
window.showSavedResponses = showSavedResponses;
window.deleteSavedResponse = deleteSavedResponse;
window.copyToClipboard = copyToClipboard; 