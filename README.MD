# 🎬 Netflix Clone — MERN Stack

A full-stack Netflix clone built with MERN Stack. Users can register, login, browse movies, watch trailers and search for movies.

## 🔗 GitHub Repository
https://github.com/ashishjoshi727/netflix-clone

---

## 🚀 Features

- 🔐 User Authentication (Register, Login, Logout)
- 🎥 Movie trailers with YouTube embed
- 🎬 Full movie details (rating, runtime, genres, budget, revenue)
- 🔍 Movie search
- 📱 Fully mobile responsive
- ⚡ Loading skeletons while data loads
- 🎭 Multiple movie categories (Popular, Now Playing, Top Rated, Upcoming)

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React.js | UI framework |
| Redux Toolkit | Global state management |
| Tailwind CSS | Styling |
| Axios | API calls |
| React Router DOM | Page navigation |
| Material UI | Dialog components |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| JWT | Authentication tokens |
| bcryptjs | Password hashing |
| Cookie Parser | Handle cookies |

### External APIs
| API | Purpose |
|-----|---------|
| TMDB API | Movies, trailers, details |
| YouTube | Trailer embed |

---

## 📁 Project Structure
```
netflix-clone/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Header.js
│       │   ├── Login.js
│       │   ├── Browse.js
│       │   ├── MainContainer.js
│       │   ├── VideoBackground.js
│       │   ├── VideoTitle.js
│       │   ├── MovieContainer.js
│       │   ├── MovieList.js
│       │   ├── MovieCard.js
│       │   ├── MovieDialog.js
│       │   ├── MovieCardSkeleton.js
│       │   ├── MovieListSkeleton.js
│       │   └── SearchMovie.js
│       ├── hooks/
│       │   ├── useNowPlayingMovies.js
│       │   ├── usePopularMovies.js
│       │   ├── useTopRatedMovies.js
│       │   ├── useUpcomingMovies.js
│       │   └── useMovieById.js
│       ├── redux/
│       │   ├── store.js
│       │   ├── userSlice.js
│       │   ├── movieSlice.js
│       │   └── searchSlice.js
│       └── utils/
│           └── constant.js
│
└── backend/
    ├── controllers/
    │   └── user.js
    ├── models/
    │   └── userModel.js
    ├── routes/
    │   └── userRoute.js
    ├── utils/
    │   └── database.js
    └── index.js
```

---

## ⚙️ How To Run This Project

### Prerequisites
- Node.js installed
- MongoDB Atlas account
- TMDB API key

### 1. Clone the repository
```bash
git clone https://github.com/ashishjoshi727/netflix-clone.git
cd netflix-clone
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file inside backend folder:
```
PORT=8080
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm start
```

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/v1/user/register | Register new user |
| POST | /api/v1/user/login | Login user |
| GET | /api/v1/user/logout | Logout user |

---

## 🔐 Security Features

- Passwords hashed using **bcrypt** with 10 salt rounds
- Authentication using **JWT tokens** stored in HTTP-only cookies
- Protected routes — unauthenticated users redirected to login
- CORS configured for frontend-backend communication
- Environment variables used for all secret keys

---

## 🧠 Key Concepts

- **Custom Hooks** — reusable logic for fetching movies from TMDB
- **Redux Toolkit** — centralized state for movies, user, search
- **JWT + Cookies** — secure stateless authentication
- **Component Architecture** — clean separation of concerns
- **Responsive Design** — mobile first using Tailwind CSS breakpoints

---

## 📸 Screenshots

> ![Login page](<Screenshot 2026-03-17 131355.png>)
> ![Home page](<Screenshot 2026-03-17 131830.png>)
> ![Movie page](<Screenshot 2026-03-17 131845.png>)
> ![Search page](<Screenshot 2026-03-17 131928.png>)




---

## 👨‍💻 Author

**Ashish Joshi**
- GitHub: [@ashishjoshi727](https://github.com/ashishjoshi727)

---

## 📝 Note

This project is built for educational purposes as part of learning MERN stack development.
TMDB API is used for movie data. This project is not affiliated with Netflix.