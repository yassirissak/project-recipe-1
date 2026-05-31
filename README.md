# Recipe Share

A full-stack recipe sharing platform — Flask backend + React/Tailwind frontend.

---

## Backend Setup

```bash
cd server

# Install pipenv if you don't have it
pip install pipenv

# Install dependencies and create the virtual environment
pipenv install

# Activate the virtual environment
pipenv shell

# Seed the database with sample data
python seed.py

# Start the server
python app.py
```

The backend runs at **http://localhost:5000**

---

## Frontend Setup

Open a new terminal tab:

```bash
cd client
npm install
npm run dev
```

The frontend runs at **http://localhost:5173**

---

## Test Accounts

| Email | Password |
|---|---|
| alice@example.com | password123 |
| bob@example.com | password123 |

---

## API Endpoints

| Method | URL | Auth? | Description |
|---|---|---|---|
| POST | /auth/register | No | Register |
| POST | /auth/login | No | Login |
| GET | /auth/me | Yes | Current user |
| GET | /recipes/ | No | List all recipes |
| GET | /recipes/:id | No | Recipe detail |
| POST | /recipes/ | Yes | Create recipe |
| PATCH | /recipes/:id | Yes (owner) | Update recipe |
| DELETE | /recipes/:id | Yes (owner) | Delete recipe |
| GET | /recipes/:id/reviews | No | List reviews |
| POST | /recipes/:id/reviews | Yes | Add review |
| DELETE | /reviews/:id | Yes (owner) | Delete review |
| GET | /favorites/ | Yes | My favorites |
| POST | /favorites/:id | Yes | Add to favorites |
| DELETE | /favorites/:id | Yes | Remove from favorites |
