# dockerized-nodejs-postgres

A small Express app and a PostgreSQL 17 database running together with Docker Compose. I built it to practice Docker, Compose and a CI build that pushes the image to Docker Hub.

## Run it

```bash
git clone https://github.com/ridvangulce/dockerized-nodejs-postgres.git
cd dockerized-nodejs-postgres
cp .env.example .env
```

Fill in `.env`, for example:

```env
DB_USER=app
DB_PASSWORD=app
DB_NAME=app
DB_INTERNAL_PORT=5432
DB_EXTERNAL_PORT=5433
APP_PORT=8080
```

Then start it:

```bash
docker compose up --build
```

- `http://localhost:8080` home page
- `http://localhost:8080/products` products read from PostgreSQL

`init.sql` creates the `products` table and adds two sample rows the first time the database starts.

## Structure

- `src/modules`: routes, controllers and services, one folder per feature
- `docker-compose.yml`: the app and the database
- `.github/workflows/docker-ci.yml`: builds the image and pushes it to Docker Hub on every push to `master`
