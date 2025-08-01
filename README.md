# 🗄️ To-Do List App — Backend

Backend service for the To-Do List App.  
Provides REST CRUD endpoints for tasks: create, read, update, delete, and mark complete.
Run the Mysql Sever on your machine

Built with:
- Node.js / Express
- Prisma ORM
- MySQL (configurable via `.env`)


## Quick Setup (Backend)

### 1. Clone & install
git clone `https://github.com/zainab-naseer/todo-list-app-back-end`

`cd todo-list-app-backend`
`npm install`

2. Create .env in project root Create a .env file in your project root with your own MySQL username & password:

`PORT=4000`
`DATABASE_URL="mysql://root:password@localhost:3306/todo_app"`

Replace <username> and <password> with your actual MySQL credentials.
Example (If password has any special characters it must be URL-encoded):

Note: If the database todo_app doesn't exist yet, create it manually:

# using mysql client
mysql -u root -p
# then inside MySQL shell:
CREATE DATABASE todo_app;

3. Prisma setup & database initialization
Generate Prisma client:
`npx prisma generate`
Run the first migration (creates tables based on prisma/schema.prisma):

npx prisma migrate dev --name init
This will:

Apply the schema to your MySQL database

Create the _prisma_migrations table

Regenerate the Prisma client

4. Start the dev server

`npm run dev`
Server should be listening on `http://localhost:4000 `(or whatever PORT you set).


# Project Structure Overview

controllers/      # create-task.js, get-tasks.js, update-task.js, delete-task.js
prisma/           # schema.prisma and migrations
routes.js         # Express routing setup
index.js          # Entry point for the server
config/           # DB or other config helpers
