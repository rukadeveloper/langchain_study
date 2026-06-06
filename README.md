# LangChain & Next.js Project

This repository contains a Next.js front-end application and a FastAPI backend service integrated with LangChain (Watsonx) and a weather proxy API.

## Directory Structure

- `main.py`: Entry point for the FastAPI application.
- `run_backend.sh`: Helper shell script to run the FastAPI application.
- `.venv/`: Python virtual environment containing backend dependencies.
- `front/`: Next.js frontend application.
- `implements/`: Implementation screenshots.
- `langchain.ipynb`: Jupyter notebook showcasing experimental LangChain chains.

---

## FastAPI Backend

The FastAPI backend runs on [http://localhost:8000](http://localhost:8000) and includes:
1. **CORS Middleware**: Set up to accept requests from Next.js (port `3000`/`3001`).
2. **LangChain Chat Endpoint (`/api/chat`)**: Utilizes `ChatWatsonx` (configured via root `.env` environment variables) to return LLM responses. Falls back to a mock response if Watsonx configuration is missing.
3. **Weather Proxy Endpoint (`/api/weather`)**: Directs query requests to `https://dev-agri.todayjeju.net/api/datahub/v0/weather/nearest-grid` for KMA 500M grid weather requests.

### Running the Backend

You can run the FastAPI backend using the helper script in the root directory:

```bash
./run_backend.sh
```

Or manually:

```bash
./.venv/bin/uvicorn main:app --reload --port 8000
```

---

## Next.js Frontend

The Next.js frontend is located in the `front/` directory.

### Running the Frontend

1. Move into the `front` directory:
   ```bash
   cd front
   ```
2. Install npm dependencies (if not already done):
   ```bash
   npm install
   ```
3. Set up your `.env.local` file by copying `.env.local.example`:
   ```bash
   cp .env.local.example .env.local
   ```
4. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   This will start the frontend on [http://localhost:3000](http://localhost:3000).
