# CampusCare 🩺

Created by **Sandeep Nambi**

## Short Description
CampusCare is a comprehensive web-based platform designed to support student mental health and well-being. It connects students with peer mentors and professional-grade AI support, providing a safe space for guidance, anonymous chat, and emergency assistance.

## Key Features
- **AI Psychiatrist Companion:** Powered by Google Gemini AI, providing empathetic, 24/7 mental health support and mood assessment.
- **Emergency Helpline & Calling:** Integrated Twilio calling system for immediate emergency assistance with mentors.
- **Student & Mentor Dashboards:** Personalized hubs for managing appointments, chats, and urgent requests.
- **Mood Tracking:** Daily mood logging and visualization to help students monitor their emotional well-being.
- **Anonymous Chat:** Confidential peer-to-peer support through anonymous real-time messaging.
- **Appointment Booking:** Seamless scheduling for regular or emergency sessions with mentors.
- **Daily Motivational Tips:** Dynamic daily quotes to inspire and uplift students.
- **Responsive & Modern UI:** A premium, dark-themed interface built with Vanilla CSS and modern design principles.

## Installation Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sandeepnambi/CampusCare.git
   cd CampusCare
   ```

2. **Install dependencies for the frontend:**
   ```bash
   cd frontend
   npm install
   ```

3. **Install dependencies for the backend:**  
   ```bash
   cd ../backend
   npm install
   ```

4. **Configure environment variables:**  
   - Create a `.env` file in the `backend` directory:
     ```env
     PORT=5001
     MONGO_URI=your_mongodb_uri
     JWT_SECRET=your_jwt_secret
     TWILIO_ACCOUNT_SID=your_sid
     TWILIO_AUTH_TOKEN=your_token
     TWILIO_PHONE_NUMBER=your_number
     ```
   - Create a `.env` file in the `frontend` directory:
     ```env
     VITE_API_URL=http://localhost:5001/api
     VITE_GEMINI_API_KEY=your_gemini_key
     ```

5. **Start the applications:**
   - Backend: `npm run dev` (in /backend)
   - Frontend: `npm run dev` (in /frontend)

## Technologies Used

- **Frontend:** React 19, Tailwind CSS (for base), Vanilla CSS (for custom themes), Framer Motion
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **AI Integration:** Google Gemini AI SDK
- **Communication:** Twilio API for emergency calls
- **Authentication:** JSON Web Tokens (JWT) & BcryptJS
- **Icons & Visuals:** React Icons, TsParticles

## License

This project is licensed under the MIT License.

