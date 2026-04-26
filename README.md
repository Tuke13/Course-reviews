# Course reviews

This project is demo version of my idea to help students to find good optinal courses.

---

## Motivation

I made this to raise my grade and also learn more about fullstack programming

---

## Live Demo

🔗 [View the live project here](https://course-reviews-a9y9.onrender.com/)

📽️ [Watch the screencast]()

---

## Screenshots

![App Screenshot](![Start screen](screenshots/startScreen.png))
This is what site looks when you load it

![App Screenshot](![Admin screen](screenshots/adminScreen.png))
This is what site looks like when you log in as admin

---

## Tech / Framework Used

**Built with:**

- [React](https://react.dev/) — Frontend UI
- [Express](https://expressjs.com/) — Backend server
- [PostgreSQL](https://www.postgresql.org/) — Database
- [Node.js](https://nodejs.org/) — Runtime environment
- [Vite](https://vitejs.dev/) — Frontend build tool
- [Joi](https://joi.dev/) — Input validation

---

## Features

- Submit course reviews with name, stars, topic, credits, site and comment
- Filter published reviews by topic
- Admin login to manage reviews
- Admins can approve or reject pending reviews
- Admins can delete published reviews

---


## Installation

### Prerequisites

- [Docker](https://www.docker.com/get-started) installed on your machine
- A PostgreSQL database (e.g. [Render](https://render.com/), [Supabase](https://supabase.com/), or local)

### Steps

1. Clone the repository:

```bash
git clone https://github.com/Tuke13/Course-reviews.git
cd Course-reviews
```

2. Create a `.env` file in the root with the following:

```env
DATABASE_URL=your_postgresql_connection_string
ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_admin_password
```

3. Build the Docker image:

```bash
docker build -t mycontainer .
```

4. Run the container:

```bash
docker run -it -p 3000:3000 --env-file .env mycontainer
```

5. Open your browser and go to:

```
http://localhost:3000
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews` | Get all approved reviews |
| GET | `/api/reviews/pending` | Get all pending reviews |
| GET | `/api/reviews/:topic` | Get approved reviews by topic |
| POST | `/api/reviews` | Submit a new review |
| PATCH | `/api/reviews/:id` | Approve a review (admin) |
| DELETE | `/api/reviews/:id` | Delete a review (admin) |
| POST | `/api/reviews/login` | Admin login |

---

## How to Use

1. Open the app in your browser
2. Fill in the review form with your course details and submit
3. Your review will appear in the pending queue for admin approval
4. Sign in as admin to approve or reject pending reviews
5. Use the topic filter to browse published reviews by category

---

## AI Usage

I used claude ai to learn concepts and how to use them. like
 - React
 - Postgresql
 - Css
 - Express
 - Docker
 - Render

Also used in debugging and making this README.

All AI-generated code was reviewed and adjusted manually before use.

---

## Credits

- [Express](https://expressjs.com/)
- [React](https://react.dev/)
- [Joi](https://joi.dev/)
- [node-postgres](https://node-postgres.com/)

---

## License

© 2026 Tuke13. All rights reserved.