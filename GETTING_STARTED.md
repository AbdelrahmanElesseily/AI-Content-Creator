# Getting Started - AI Content Creator

Quick start guide to get the AI Content Creator running locally.

## Prerequisites

- Node.js 18+
- Python 3.8+
- Git

## Quick Setup (5 minutes)

### 1. Clone or Open Project

```bash
cd AI-Content-Creator
```

### 2. Get API Keys (1 minute)

**Get Groq API Key:**

- Visit: https://console.groq.com
- Sign up/Log in
- Copy your API key

**Get Tavily API Key:**

- Visit: https://tavily.com
- Sign up/Log in
- Copy your API key

### 3. Setup Backend

```bash
cd langgraph-backend

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\Activate.ps1
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env

# Edit .env and add your API keys
# GROQ_API_KEY=your_key_here
# TAVILY_API_KEY=your_key_here
```

### 4. Setup Frontend

```bash
# Open new terminal in project root
cd ..

# Install dependencies
pnpm install
# or: npm install
```

## Running the Application

### Terminal 1 - Start Backend

```bash
cd langgraph-backend

# Activate virtual environment (if not already active)
# Windows:
.\venv\Scripts\Activate.ps1
# macOS/Linux:
source venv/bin/activate

# Run backend
python agent.py
# Or: ./start.bat (Windows)
```

**Backend will start at:** `http://localhost:8000`

### Terminal 2 - Start Frontend

```bash
# From project root
pnpm dev
# or: npm run dev
```

**Frontend will start at:** `http://localhost:3000`

## Using the Application

### 1. Discover Ideas

- Go to Idea Explorer tab
- Enter a topic you're interested in (e.g., "AI trends", "fitness hacks")
- Browse trending topics
- Click "Use idea" on any topic

### 2. Generate Script

- Topic automatically transfers to Script Generator
- Choose script type (YouTube, Podcast, etc.)
- Select duration and tone
- Click "Generate"
- Copy the generated script

## File Locations

| Component     | File                         | Purpose                 |
| ------------- | ---------------------------- | ----------------------- |
| Idea Explorer | `langgraph-backend/agent.py` | Trend search agent      |
| Script Writer | `langgraph-backend/agent.py` | Script generation agent |
| Frontend      | `src/app/page.tsx`           | Main UI                 |
| API Keys      | `langgraph-backend/.env`     | Your credentials        |

## Troubleshooting

### "ModuleNotFoundError: No module named 'langgraph'"

```bash
# Make sure you're in the virtual environment and installed packages:
python -m pip install -r requirements.txt
```

### "NEXT_PUBLIC_API_URL not set"

- Create `.env.local` in project root
- Add: `NEXT_PUBLIC_API_URL=http://localhost:8000`

### "API key not found"

- Check `.env` file in `langgraph-backend/` directory
- Add your actual API keys (not placeholders)
- Restart the backend

### Port already in use

Backend on different port:

```bash
python agent.py --port 8001
```

## Next Steps

1. **Customize**: Edit agent prompts in `langgraph-backend/agent.py`
2. **Deploy**: See deployment guide in README.md
3. **Share**: Push to GitHub following GITHUB_SETUP.md
4. **Extend**: Add more agents or features

## Helpful Commands

```bash
# View backend logs
tail langgraph-backend/logs.txt

# Format code
pnpm format

# Run linter
pnpm lint

# Build for production
pnpm build
pnpm start
```

## Documentation

- Full setup: See [README.md](README.md)
- GitHub setup: See [GITHUB_SETUP.md](GITHUB_SETUP.md)
- Project structure: See [README.md#project-structure](README.md#-project-structure)

---

**Happy Creating!** 🚀
