# Microsoft Copilot Clone - AI Assistant

A fully functional AI-powered assistant inspired by Microsoft Copilot, built with HTML, CSS, and JavaScript. This application provides a clean, modern interface for interacting with an AI assistant.

## 🚀 Features

### ✅ Core Features
- **Real-time Chat Interface**: Clean, minimalistic UI with a chat input box
- **AI Response Generation**: Powered by free AI APIs with fallback responses
- **Smart Suggestions**: Pre-defined action buttons for common tasks
- **Voice Recognition**: Speech-to-text functionality
- **Chat History**: Persistent storage of conversations
- **Saved Responses**: Save and manage important AI responses
- **Responsive Design**: Works on desktop and mobile devices

### 🎨 UI Features
- **Dark Theme**: Modern dark interface matching Copilot's design
- **Smooth Animations**: Typing indicators and smooth transitions
- **Interactive Elements**: Hover effects and visual feedback
- **Keyboard Shortcuts**: Quick access to features
- **Loading States**: Visual feedback during AI processing

### 🔧 Functionality
- **Quick Response Menu**: Pre-defined responses for common interactions
- **Copy to Clipboard**: One-click copying of AI responses
- **Like/Save Responses**: Mark and save important responses
- **History Management**: View and clear chat history
- **File Attachment**: Ready for future file upload functionality

## 📁 File Structure

```
microsoftclone/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
├── README.md           # This file
└── .vscode/
    └── sftp.json       # Deployment configuration
```

## 🛠️ Setup Instructions

### 1. Local Development
1. Clone or download the project files
2. Open `index.html` in a web browser
3. Start chatting with the AI assistant!

### 2. Web Deployment
The project is configured for FTP deployment to `ftp.planetearth.school`. Files will automatically upload when saved.

### 3. AI API Integration (Optional)
To use real AI responses instead of fallback responses:

1. Get a free API key from [Hugging Face](https://huggingface.co/settings/tokens)
2. Replace `'Bearer hf_xxx'` in `script.js` line 147 with your actual API key
3. The app will use the Hugging Face Inference API for AI responses

## 🎯 How to Use

### Basic Chat
1. Type your message in the chat input box
2. Press Enter or click the send button
3. The AI will respond with helpful information

### Quick Actions
- Click any of the suggested action buttons (Create an image, Improve writing, etc.)
- These will automatically populate the chat input with relevant prompts

### Voice Input
- Click the microphone icon to start voice recognition
- Speak your message clearly
- The app will transcribe and send your message

### Managing Responses
- **Copy**: Click the copy icon on any AI response
- **Save**: Click the bookmark icon to save important responses
- **Like**: Click the thumbs-up icon to mark responses as helpful

### Keyboard Shortcuts
- `Enter`: Send message
- `Ctrl/Cmd + Enter`: Send message (alternative)
- `Ctrl/Cmd + H`: Toggle chat history sidebar
- `Ctrl/Cmd + S`: Show saved responses
- `Escape`: Close modals and sidebars

### Chat History
- All conversations are automatically saved
- Access recent conversations from the history sidebar
- Clear all history using the trash icon

## 🎨 Customization

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- The app uses CSS custom properties for easy theming
- Responsive breakpoints are included for mobile optimization

### Functionality
- Edit `script.js` to add new features
- Modify AI response generation in the `generateAIResponse()` function
- Add new action buttons by updating the HTML and JavaScript

### AI Integration
- Replace the Hugging Face API with other AI services
- Modify the `generateAIResponse()` function for different APIs
- Add more sophisticated response handling

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript (ES6+)**: Modern JavaScript with async/await
- **Local Storage**: Persistent data storage
- **Web Speech API**: Voice recognition
- **Fetch API**: HTTP requests for AI integration

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- Lazy loading of chat history
- Efficient DOM manipulation
- Optimized animations
- Responsive image handling

## 🚀 Future Enhancements

### Planned Features
- [ ] File upload and attachment support
- [ ] Multiple AI model selection
- [ ] Export chat history to PDF
- [ ] Custom themes and appearance settings
- [ ] Multi-language support
- [ ] Advanced voice commands
- [ ] Integration with external services

### API Integrations
- [ ] OpenAI GPT models
- [ ] Google AI services
- [ ] Azure Cognitive Services
- [ ] Custom AI endpoints

## 📱 Mobile Optimization

The application is fully responsive and optimized for mobile devices:
- Touch-friendly interface
- Swipe gestures for navigation
- Optimized input methods
- Mobile-specific UI adjustments

## 🔒 Privacy & Security

- All data is stored locally in the browser
- No personal information is transmitted to external services
- Chat history can be cleared at any time
- Optional AI API integration uses secure HTTPS connections

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the browser console for error messages
2. Ensure all files are properly loaded
3. Verify your internet connection for AI API features
4. Try clearing browser cache and local storage

---

**Enjoy your AI assistant! 🤖✨** 