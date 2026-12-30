# Moji Dojo

Moji Dojo is an interactive website for learning the basic Japanese writing systems:

- Hiragana
- Katakana
- Kanji
- Romanji (romaji)

It includes character charts, pronunciation audio, quizzes, and matching exercises.

**Live project:** [https://mojidojo.net](https://mojidojo.net)

The project is hosted on an **AWS EC2 instance** and uses **Cloudflare** for the
`mojidojo.net` domain. The live application can be inspected at
**[mojidojo.net](https://mojidojo.net)**.

## Features

- Explore hiragana and katakana character charts
- Listen to pronunciation recordings
- Test kana knowledge with quizzes
- Match Japanese characters with their romanji readings
- Compare basic information about hiragana, katakana, and kanji

## Technology

- **Frontend:** Next.js, React, TypeScript, Bootstrap
- **Backend:** Django and Django REST Framework
- **Infrastructure:** Docker Compose, Nginx, and Certbot
- **Hosting:** AWS EC2
- **Domain and proxy:** Cloudflare
- **Database:** SQLite

## Project structure

```text
react-frontend/       Next.js web application
django-backend/       Django REST API and Japanese character assets
nginx/                Reverse proxy configuration
deploy/               HTTPS certificate setup script
docker-compose.yml    Local development services
docker-compose.prod.yml
                      Production services
```

## Run locally with Docker

From the project root:

```bash
docker compose up --build
```

The services are available at:

- Frontend: http://localhost:3000
- Django API: http://localhost:8000/api/

Stop the services with:

```bash
docker compose down
```

## Run without Docker

Create the backend virtual environment and install dependencies:

```bash
cd django-backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

In a second terminal, start the frontend:

```bash
cd react-frontend
npm install
npm run dev
```

## Tests

Run the frontend tests:

```bash
cd react-frontend
npm test -- --runInBand
```

Run the backend tests:

```bash
cd django-backend
python manage.py test
```

## Production deployment

The production Compose configuration runs the Next.js frontend, Django backend,
Nginx reverse proxy, and Certbot certificate renewal service.

On an EC2 instance, copy `.env.example` to `.env` and set a secure Django secret
key, allowed hosts, and trusted origins:

```bash
cp .env.example .env
docker compose -f docker-compose.prod.yml up -d --build
```

The first-time HTTPS certificate can be created with:

```bash
sh deploy/init-letsencrypt.sh
```
