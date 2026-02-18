# 🔮 MongoDB NLP Query Engine

An AI-powered natural language interface for MongoDB that converts plain English questions into MongoDB queries and executes them in real-time.

![AI Powered](https://img.shields.io/badge/AI-Powered-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933)

## ✨ Features

- 🤖 **AI-Powered Query Generation** - Uses Ollama (llama3.2) to convert natural language to MongoDB queries
- 🎯 **Real-time Results** - Instant query execution and data visualization
- 🎨 **Modern UI/UX** - Beautiful gradient design with smooth animations
- 📊 **Smart Data Display** - Card-based results with color-coded values
- 🕒 **Query History** - Track your recent queries
- ⚙️ **Configurable Limits** - Control the number of results returned
- 🔒 **Query Validation** - Built-in security to prevent malicious queries

## 🏗️ Architecture

```
HNGO_Solution/
├── nlp-mongo-backend/          # Node.js + Express backend
│   ├── models/                 # MongoDB schemas
│   ├── routes/                 # API endpoints
│   ├── services/               # AI service (Ollama integration)
│   ├── security/               # Query validation
│   └── server.js               # Entry point
│
└── nlp-mongo-frontend/         # React frontend
    ├── src/
    │   ├── components/         # React components
    │   ├── api.js              # API client
    │   └── styles.css          # Styling
    └── public/                 # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB
- Ollama installed locally ([Download](https://ollama.ai))

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd HNGO_Solution
```

2. **Setup Backend**
```bash
cd nlp-mongo-backend
npm install
```

3. **Configure Environment Variables**
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name

GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

4. **Setup Frontend**
```bash
cd ../nlp-mongo-frontend
npm install
```

5. **Install and Start Ollama**
```bash
# Install Ollama from https://ollama.ai
# Pull the llama3.2 model
ollama pull llama3.2

# Start Ollama service
ollama serve
```

### Running the Application

1. **Start Backend** (Terminal 1)
```bash
cd nlp-mongo-backend
node server.js
```

2. **Start Frontend** (Terminal 2)
```bash
cd nlp-mongo-frontend
npm start
```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📖 Usage Examples

### Supported Query Types

**User Queries:**
- "Show all users"
- "Find users from Mumbai"
- "Get users older than 25"
- "Show users from Bangalore"

**Order Queries:**
- "Show all orders"
- "Find delivered orders"
- "Get pending orders"

### Query Syntax

The AI understands:
- **Cities**: Mumbai, Bangalore, Delhi, Pune, Hyderabad
- **Age Comparisons**: "older than", "younger than", "above", "below"
- **Order Status**: delivered, pending, cancelled
- **Collections**: users, orders

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Ollama** - Local AI model (llama3.2)
- **Axios** - HTTP client

### Frontend
- **React** - UI library
- **Axios** - API client
- **CSS3** - Styling with gradients and animations

## 🔒 Security Features

- Query validation to prevent injection attacks
- Sanitized user inputs
- Rate limiting ready
- Environment variable protection
- CORS configuration

## 📊 Database Schema

### Users Collection
```javascript
{
  name: String,
  city: String,
  age: Number,
  email: String
}
```

### Orders Collection
```javascript
{
  product: String,
  amount: Number,
  status: String,
  city: String
}
```

## 🎨 UI Features

- Gradient background design
- Animated loading states
- Hover effects on cards
- Responsive mobile design
- Query history tracking
- Real-time result count
- Color-coded data values

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Ollama for local AI model hosting
- MongoDB for the database
- React community for excellent documentation

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Made with ❤️ using AI and MongoDB**
