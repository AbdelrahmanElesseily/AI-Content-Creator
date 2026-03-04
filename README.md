# AI Content Creator

AI Content Creator is an intelligent content creation platform that helps you discover trending topics and generate professional scripts powered by advanced AI—all in one streamlined workflow. Built with Next.js frontend and LangGraph backend.

## Features

### 📝 Script Generation

- **AI-Powered Script Writing**: Generate professional scripts using Groq's LLaMA 3.3 70B model
- **Multiple Script Types**: Video scripts, podcasts, presentations, YouTube videos, explainer videos, and more
- **Customizable Parameters**: Choose duration, tone, and style
- **Copy-Ready Output**: Instantly copy generated scripts to your clipboard

### 💡 Idea Explorer

- **Trending Topic Search**: Discover hot topics using Tavily's real-time web search
- **AI Summarization**: Automatically summarize topics into concise, script-ready descriptions
- **One-Click Integration**: Seamlessly transfer ideas to the script generator with automatic topic prefill

### 🎨 Modern UI

- **Responsive Design**: Built with Tailwind CSS and shadcn/ui components
- **Real-time Streaming**: Chat interface with real-time message streaming
- **Smooth Interactions**: Professional animations and transitions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (for frontend)
- Python 3.8+ (for backend)
- pip/pnpm package managers
- Virtual environment for Python (recommended)

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/your-username/AI-Content-Creator.git
cd AI-Content-Creator
```

#### 2. Frontend Setup (Next.js)

```bash
# Install dependencies
pnpm install
# or
npm install

# Create .env.local file for frontend configuration
# Add any required environment variables
```

#### 3. Backend Setup (LangGraph)

```bash
cd langgraph-backend

# Create and activate virtual environment
python -m venv venv

# Windows
.\venv\Scripts\Activate.ps1

# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

## 🔑 API Keys Configuration

You'll need to configure the following API keys. Create a `.env` file in the `langgraph-backend` directory:

### Groq API

- **Purpose**: AI-powered script generation and topic summarization
- **Get your API key**: https://console.groq.com
- **Add to .env**:

```
GROQ_API_KEY=your-groq-api-key-here
```

### Tavily API

- **Purpose**: Real-time trending topic search
- **Get your API key**: https://tavily.com
- **Add to .env**:

```
TAVILY_API_KEY=your-tavily-api-key-here
```

## 📚 Usage

### Running the Application

#### Start the Backend (LangGraph)

```bash
cd langgraph-backend

# On Windows
start.bat

# Or manually:
python -m uvicorn agent:app --reload --host 0.0.0.0 --port 8000
```

#### Start the Frontend (Next.js)

```bash
# From the root directory
pnpm dev
# or
npm run dev
```

The application will be available at `http://localhost:3000`

### Workflow

**Step 1: Find Trending Ideas**

- Navigate to the Idea Explorer
- Enter what you want to find ideas for (e.g., "AI technology", "fitness trends")
- Browse trending topics and select ones you like

**Step 2: Generate Your Script**

- The selected topic is automatically transferred to the Script Generator
- Choose your script type (Video Script, Podcast, YouTube Video, etc.)
- Select duration and tone
- Click "Generate Script" and watch the AI create your content
- Copy the script to your clipboard with one click

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Real-time**: LangGraph SDK for streaming

### Backend

- **Framework**: LangGraph
- **Language**: Python
- **AI Models**:
  - Groq (LLaMA 3.3 70B Versatile) - Script generation & summarization
  - Tavily Search API - Real-time web search
- **Package Manager**: pip

## 📁 Project Structure

```
AI-Content-Creator/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── api/                # API routes
│   ├── components/             # React components
│   │   ├── thread/             # Thread/chat components
│   │   ├── ui/                 # shadcn/ui components
│   │   └── icons/              # SVG icons
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utility functions
│   └── providers/              # Context providers
│
├── langgraph-backend/
│   ├── agent.py               # LangGraph agent definitions
│   ├── langgraph.json         # LangGraph configuration
│   ├── requirements.txt       # Python dependencies
│   ├── start.bat              # Startup script (Windows)
│   └── .env                   # API keys (create this file)
│
├── public/                     # Static assets
├── package.json               # Frontend dependencies
├── tsconfig.json              # TypeScript configuration
├── next.config.mjs            # Next.js configuration
├── tailwind.config.js         # Tailwind CSS configuration
└── README.md                  # Project documentation
```

## 🔧 Configuration

### Frontend Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend Environment Variables

Create a `.env` file in the `langgraph-backend` directory:

```
GROQ_API_KEY=your-groq-api-key-here
TAVILY_API_KEY=your-tavily-api-key-here
```

## 📝 Available Scripts

### Frontend

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm format       # Format code with Prettier
```

### Backend

```bash
python agent.py   # Run LangGraph agent locally
# or
./start.bat       # Windows startup script
```

## 🎯 Features in Detail

### Script Generation

- **Smart Prompting**: Automatically enhances user input for optimal AI results
- **Real-time Generation**: See your script created in seconds
- **Professional Formatting**: Includes hooks, structure, transitions, and stage directions
- **Flexible Output**: Supports multiple tones from professional to humorous
- **Multiple Formats**: Video scripts, podcasts, presentations, explainer videos, educational content, and more
- **Duration Control**: Generate scripts for specific time lengths

### Idea Explorer

- **Advanced Search**: Powered by Tavily's deep web crawling technology
- **AI Summarization**: Uses Groq to condense complex topics into clear summaries
- **Direct Integration**: Click to automatically populate the script generator
- **Real-time Results**: Get up-to-date trending topics instantly

## 📄 License

This project is open source and available under the MIT License. See the [LICENSE](LICENSE) file for more details.

## 🙏 Acknowledgments

- [Groq](https://groq.com) for providing lightning-fast LLM inference with LLaMA 3.3 70B
- [Tavily](https://tavily.com) for real-time web search capabilities
- [LangChain](https://langchain.com) and [LangGraph](https://langgraph.js.org) for the agent framework
- [Next.js](https://nextjs.org) for the React framework
- [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) for UI components

## 💡 Use Cases

- **Content Creators**: Find trending topics and generate video scripts
- **YouTubers**: Research what's hot and create engaging content faster
- **Podcasters**: Discover discussion topics and structure episodes
- **Marketers**: Stay on top of trends and create timely content
- **Educators**: Find relevant topics and create educational materials
- **Social Media Managers**: Generate content ideas and scripts for multiple platforms

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, questions, or feedback, please:

- Open an issue on GitHub
- Check existing documentation
- Review the code comments and docstrings

## 🔐 Security

- Never commit `.env` files with real API keys
- Use environment variables for sensitive data
- Keep dependencies updated for security patches

---

**Happy Content Creating! 🎬✨**
