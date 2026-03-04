# LangGraph Backend

AI agents for content creation powered by LangGraph and LLMs.

## Overview

This backend contains two main agents:

1. **Idea Explorer** - Discovers trending topics using Tavily search
2. **Script Writer** - Generates professional scripts using Groq LLM

## Setup

### Prerequisites

- Python 3.8+
- Virtual environment

### Installation

```bash
# Create virtual environment
python -m venv venv

# Activate
# Windows:
.\venv\Scripts\Activate.ps1
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Environment Variables

Create `.env` file (copy from `.env.example`):

```env
GROQ_API_KEY=your-groq-key-here
TAVILY_API_KEY=your-tavily-key-here
```

## Running

```bash
# Windows
./start.bat

# Or manually
python agent.py
```

Backend runs on: `http://localhost:8000`

## Agents

### Idea Explorer

- Uses Tavily API for real-time web search
- Extracts trending topics
- Summarizes for script generation
- Returns top 5 results

### Script Writer

- Uses Groq LLaMA 3.3 70B model
- Generates professional scripts
- Supports multiple formats (YouTube, Podcast, etc.)
- Asks for clarification if parameters missing

## Dependencies

- `langgraph` - Agent framework
- `langchain-groq` - Groq LLM integration
- `langchain-core` - Core LangChain utilities
- `tavily-python` - Search API client
- `python-dotenv` - Environment variable management
- `requests` - HTTP requests

## API Keys

Get free API keys from:

- **Groq**: https://console.groq.com
- **Tavily**: https://tavily.com

## Files

- `agent.py` - Main agent definitions
- `langgraph.json` - LangGraph configuration
- `requirements.txt` - Python dependencies
- `start.bat` - Windows startup script
- `.env.example` - Environment template

---

See main [README.md](../README.md) for full documentation.
