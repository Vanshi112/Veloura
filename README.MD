Yes — **copy everything below and paste it directly into your `README.md`**.

# 👗 Veloura — AI-Powered Digital Wardrobe

> **An intelligent digital wardrobe that analyzes your clothes using AI and recommends outfits based on occasion, weather, and style compatibility.**

Veloura is a full-stack AI-powered digital wardrobe application that helps users organize their clothing and generate personalized outfit recommendations.

Users can upload images of their clothes, and **Google Gemini Vision** automatically extracts structured fashion metadata such as category, color, material, pattern, season, formality, warmth, and style profile. This metadata is then used by a recommendation engine to generate and rank suitable outfits.

## ✨ Features

* 🔐 Secure user authentication using JWT and HTTP-only cookies
* 👕 Upload and manage clothing items
* 🤖 AI-powered clothing analysis using Google Gemini Vision
* ☁️ Image storage and optimization with Cloudinary
* 👗 Personalized outfit recommendations
* 🌦️ Weather-aware outfit suggestions
* 🎯 Occasion-based recommendations
* ❤️ Mark clothing items as favorites
* 📊 Dashboard with wardrobe statistics and recent uploads
* 🧠 Rule-based recommendation engine with confidence scoring
* 🔒 Protected routes and user-specific wardrobe access

---

## 🧠 How It Works

```text
Upload Clothing Image
        ↓
      Multer
        ↓
    Cloudinary
        ↓
 Google Gemini Vision
        ↓
Extract Fashion Metadata
        ↓
      MongoDB
        ↓
 Digital Wardrobe
        ↓
Recommendation Engine
        ↓
Generate + Validate + Score + Rank
        ↓
 Personalized Outfit Suggestions
```

---

## 🤖 AI-Powered Clothing Analysis

When a user uploads a clothing image, Veloura uses **Google Gemini Vision** to extract structured metadata.

The extracted information can include:

* Category
* Subcategory
* Color
* Material
* Pattern
* Season
* Occasion
* Formality Grade
* Style Profile
* Breathability
* Warmth Rating

Instead of repeatedly calling the AI model during every recommendation, the metadata is generated during upload and stored in MongoDB. This reduces API calls and improves recommendation speed.

---

## 👗 Outfit Recommendation Engine

Veloura uses a rule-based recommendation pipeline to generate suitable outfits.

```text
User Context
(Occasion + Weather)
        ↓
Load User Wardrobe
        ↓
Filter Suitable Clothing
        ↓
Generate Outfit Candidates
        ↓
Validate Compatibility
        ↓
Calculate Confidence Score
        ↓
Rank Outfits
        ↓
Return Best Recommendations
```

Recommendations consider factors such as:

* 🎯 Occasion compatibility
* 🌦️ Weather suitability
* 👔 Style consistency
* 🧵 Material compatibility
* 🔥 Warmth and breathability
* ❤️ Favorite clothing items
* 📊 Outfit confidence score

---

## 🌦️ Weather-Aware Recommendations

Veloura can use weather information to improve outfit suggestions.

For example:

```text
Hot Weather
↓
Lightweight + Breathable Clothing
```

```text
Cold Weather
↓
Warm Clothing + Layering + Outerwear
```

Weather conditions influence garment selection based on warmth, breathability, and layering requirements.

---

## 🏗️ Architecture

Veloura follows a modular backend architecture:

```text
Client
   ↓
Routes
   ↓
Controllers
   ↓
Services
   ↓
Models
   ↓
MongoDB
```

External services such as **Cloudinary** and **Google Gemini Vision** are integrated through the service layer.

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* ShadCN UI
* Axios
* React Hook Form
* Zod
* Context API

### Backend

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose

### AI & Cloud

* Google Gemini Vision API
* Cloudinary
* Open-Meteo API

### Authentication & Security

* JWT
* bcrypt
* HTTP-only Cookies
* Helmet
* CORS
* Cookie Parser

---

## 🔌 Core API Endpoints

### Authentication

| Method | Endpoint           | Description          |
| ------ | ------------------ | -------------------- |
| POST   | `/api/auth/signup` | Create a new account |
| POST   | `/api/auth/login`  | Login user           |
| POST   | `/api/auth/logout` | Logout user          |
| GET    | `/api/auth/me`     | Get current user     |

### Wardrobe

| Method | Endpoint                    | Description                 |
| ------ | --------------------------- | --------------------------- |
| POST   | `/api/clothes/upload`       | Upload and analyze clothing |
| GET    | `/api/clothes`              | Get user's wardrobe         |
| DELETE | `/api/clothes/:id`          | Delete clothing item        |
| PATCH  | `/api/clothes/:id/favorite` | Toggle favorite             |

### Dashboard

| Method | Endpoint         | Description             |
| ------ | ---------------- | ----------------------- |
| GET    | `/api/dashboard` | Get wardrobe statistics |

### Recommendations

| Method | Endpoint                 | Description                   |
| ------ | ------------------------ | ----------------------------- |
| POST   | `/api/outfits/recommend` | Generate personalized outfits |

Example request:

```json
{
  "occasion": "College",
  "weather": "Warm"
}
```

---

## 🔐 Security

Veloura implements:

* Password hashing using bcrypt
* JWT-based authentication
* HTTP-only authentication cookies
* Protected API routes
* User-specific resource authorization
* Environment variables for sensitive credentials
* Helmet security headers
* CORS configuration
* Input validation

---

## 📁 Backend Structure

```text
server/
│
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validations/
│   └── server.ts
│
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/vanshi112/Veloura.git
cd Veloura
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Create `.env`

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

GEMINI_API_KEY=your_gemini_api_key

CLIENT_URL=http://localhost:5173
```

### Run the Backend

```bash
npm run dev
```

---

## 🔮 Future Improvements

* 🧠 ML-based personalized recommendations
* 👍 Learn user preferences from outfit feedback
* 👕 Virtual try-on
* 📅 Outfit planner and calendar
* 🔄 Recommendation history
* 📱 Mobile application
* ⚡ Redis caching
* 🐳 Docker deployment
* 📈 Advanced wardrobe analytics

---

## 💡 Key Design Decision

**AI is used during clothing upload rather than every recommendation.**

```text
Upload
  ↓
Gemini Vision
  ↓
Store Structured Metadata
  ↓
Fast Local Recommendation Engine
```

This approach reduces API costs, improves response time, and makes recommendations more predictable and explainable.

---

## 👩‍💻 Author

**Vanshika Sharma**

GitHub: [vanshi112](https://github.com/vanshi112?utm_source=chatgpt.com)

---

⭐ **If you like Veloura, consider giving the repository a star!**

