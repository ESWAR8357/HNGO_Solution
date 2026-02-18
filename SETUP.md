# 🛠️ Setup Guide

## Step-by-Step Installation

### 1. Prerequisites Installation

#### Install Node.js
- Download from [nodejs.org](https://nodejs.org/)
- Verify installation:
```bash
node --version
npm --version
```

#### Install Ollama
- Download from [ollama.ai](https://ollama.ai)
- Install and start the service
- Pull the required model:
```bash
ollama pull llama3.2
```

### 2. MongoDB Setup

#### Option A: MongoDB Atlas (Cloud)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password

#### Option B: Local MongoDB
1. Download from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install and start MongoDB service
3. Use connection string: `mongodb://localhost:27017/nlp_db`

### 3. Project Setup

#### Clone and Install
```bash
# Clone the repository
git clone <your-repo-url>
cd HNGO_Solution

# Install backend dependencies
cd nlp-mongo-backend
npm install

# Install frontend dependencies
cd ../nlp-mongo-frontend
npm install
```

#### Configure Environment Variables
```bash
cd nlp-mongo-backend
cp .env.example .env
```

Edit `.env` file:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here

# Optional: For Groq API (alternative to Ollama)
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.1-8b-instant
```

### 4. Seed Database (Optional)

Add sample data:
```bash
cd nlp-mongo-backend
node addUsers.js
```

### 5. Start the Application

#### Terminal 1 - Start Ollama
```bash
ollama serve
```

#### Terminal 2 - Start Backend
```bash
cd nlp-mongo-backend
node server.js
```

You should see:
```
Server running on port 5000
MongoDB connected
```

#### Terminal 3 - Start Frontend
```bash
cd nlp-mongo-frontend
npm start
```

Browser will open automatically at `http://localhost:3000`

### 6. Verify Installation

1. Open http://localhost:3000
2. Try a query: "Show all users"
3. Check if results appear

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file has correct MONGO_URI
- Check if port 5000 is available

### Frontend won't connect
- Verify backend is running on port 5000
- Check browser console for errors
- Clear browser cache

### Ollama errors
- Ensure Ollama service is running: `ollama serve`
- Verify llama3.2 model is installed: `ollama list`
- Check Ollama is accessible: `curl http://localhost:11434`

### No results showing
- Check backend console for AI response logs
- Verify MongoDB has data: `node viewDB.js`
- Try simpler queries first

## Alternative: Using Groq API

If you prefer cloud-based AI instead of local Ollama:

1. Get API key from [console.groq.com](https://console.groq.com)
2. Add to `.env`:
```env
GROQ_API_KEY=your_key_here
GROQ_MODEL=llama-3.1-8b-instant
```
3. Modify `aiService.js` to use Groq instead of Ollama

## Development Tips

- Use `nodemon` for auto-restart: `npm install -g nodemon`
- Run backend with: `nodemon server.js`
- Check logs in backend console for debugging
- Use browser DevTools (F12) to inspect frontend

## Next Steps

- Customize the UI in `src/styles.css`
- Add more query examples in `QueryForm.js`
- Extend database schema in `models/`
- Add authentication (optional)

---

Need help? Open an issue on GitHub!
