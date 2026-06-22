# 🛍️ ShopEase — Full-Stack E-Commerce Web Application

A complete online store built with the **MERN stack** (MongoDB, Express, React, Node.js).

This README is written for **complete beginners**. Every step is explained in plain language, in the exact order you should do them. You do not need any prior experience — just follow along from top to bottom. Copy each command exactly as written into your terminal and press Enter.

> 💡 **What is a "terminal"?** It's a black/white window where you type text commands instead of clicking buttons. On Windows it's called "Command Prompt" or "PowerShell". On Mac it's called "Terminal". In VS Code, you can open one with `` Ctrl + ` `` (Windows) or `` Cmd + ` `` (Mac).

---

## 📑 Table of Contents

1. [What This Project Does](#1-what-this-project-does)
2. [Glossary — Words You'll See in This Guide](#2-glossary--words-youll-see-in-this-guide)
3. [Features](#3-features)
4. [Tech Stack](#4-tech-stack)
5. [Folder Structure](#5-folder-structure)
6. [Step 1: Install the Tools You Need](#6-step-1-install-the-tools-you-need)
7. [Step 2: Get the Project Files](#7-step-2-get-the-project-files)
8. [Step 3: Create a Free MongoDB Database](#8-step-3-create-a-free-mongodb-database)
9. [Step 4: Set Up the Backend (Server)](#9-step-4-set-up-the-backend-server)
10. [Step 5: Set Up the Frontend (Website)](#10-step-5-set-up-the-frontend-website)
11. [Step 6: Open and Test the App](#11-step-6-open-and-test-the-app)
12. [Step 7: (Optional) Image Uploads with Cloudinary](#12-step-7-optional-image-uploads-with-cloudinary)
13. [Step 8: (Optional) Email Notifications](#13-step-8-optional-email-notifications)
14. [Running Tests](#14-running-tests)
15. [How to Upload This Project to GitHub](#15-how-to-upload-this-project-to-github)
16. [Docker Setup (Optional, Advanced)](#16-docker-setup-optional-advanced)
17. [Deploying to the Internet (Vercel + Render)](#17-deploying-to-the-internet-vercel--render)
18. [API Documentation](#18-api-documentation)
19. [Troubleshooting — Common Errors and Fixes](#19-troubleshooting--common-errors-and-fixes)
20. [Frequently Asked Questions](#20-frequently-asked-questions)
21. [License](#21-license)

---

## 1. What This Project Does

ShopEase is a working online shop, like a mini Amazon. It has two main parts:

- **Frontend** — the website people see and click on (built with React). This is what runs in your browser.
- **Backend** — the "brain" that stores data and handles logins, products, and orders (built with Node.js + Express). This runs on a server and talks to a database.
- **Database** — where all the information is permanently stored (we use MongoDB).

These three pieces talk to each other: you click a button on the **frontend** → it sends a request to the **backend** → the backend reads/writes data in the **database** → sends a response back → the frontend shows you the result.

---

## 2. Glossary — Words You'll See in This Guide

| Word | What It Means |
|---|---|
| **Terminal / Command Line** | A text window where you type commands |
| **Repository (repo)** | A project folder that is tracked by Git/GitHub |
| **Clone** | Downloading a copy of a GitHub repository to your computer |
| **Git** | A tool that tracks changes to your code |
| **GitHub** | A website that stores your Git repositories online |
| **npm** | A tool that downloads and installs code packages your project needs |
| **Dependencies** | Other people's code that your project needs to run (installed via `npm install`) |
| **Environment variable (`.env` file)** | A file holding secret settings (passwords, keys) that should never be shared publicly |
| **API** | A set of URLs your frontend calls to get/send data to the backend |
| **JWT (JSON Web Token)** | A secure "ticket" proving you're logged in |
| **Localhost** | Your own computer, when running something locally (e.g. `http://localhost:5000` means "port 5000 on my own machine") |
| **Port** | A "door number" on your computer that a running program listens on |
| **Deploy / Deployment** | Putting your app on the real internet so anyone can visit it |

---

## 3. Features

### 👤 Authentication & Authorization
- User registration & login with JWT
- Passwords hashed with bcrypt (never stored as plain text)
- Role-based access control (`user` / `admin`)
- Protected routes (frontend & backend)
- Persistent login (stay logged in after refreshing the page)

### 🛒 Customer Features
- Browse products with search, category filters, sorting, pagination
- Product detail pages with reviews & star ratings
- Add to cart, update quantity, remove items
- Wishlist
- Checkout with shipping address & payment method
- Order history with a visual order status timeline
- Light/Dark theme toggle
- Toast notifications, loading/empty/error states

### 🛠️ Admin Features
- Admin dashboard with revenue/orders/products/users stats
- Full product CRUD (create, read, update, delete) with image upload
- Inventory (stock) management
- View & update order status for every customer
- User management (change roles, delete users)
- Analytics dashboard with charts (Chart.js)
- Audit log of admin actions

### ⚙️ Backend Engineering
- REST API with clean folder separation (routes/controllers/models/middleware)
- Centralized error handling
- Input validation (`express-validator`)
- Pagination, search & filtering
- Security middleware (`helmet`, `cors`, rate limiting, sanitization)
- Email notifications (Nodemailer)
- Image uploads (Cloudinary)
- Swagger API documentation
- Jest + Supertest automated tests
- Database seed script with demo data

---

## 4. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js (Vite), Tailwind CSS, React Router, Axios, Context API, Chart.js |
| Backend | Node.js, Express.js, JWT, bcrypt, express-validator, Multer, Nodemailer |
| Database | MongoDB Atlas + Mongoose |
| Image Storage | Cloudinary |
| Testing | Jest, Supertest, mongodb-memory-server |
| API Docs | Swagger (OpenAPI 3) |
| DevOps | Docker, docker-compose, GitHub Actions |
| Deployment | Vercel (frontend), Render (backend) |

---

## 5. Folder Structure

```
ecommerce-app/
├── backend/                   # The "brain" - server & database logic
│   ├── src/
│   │   ├── config/            # Database & Cloudinary setup
│   │   ├── controllers/       # Functions that handle each request
│   │   ├── docs/              # Swagger (API docs) setup
│   │   ├── middleware/        # Login checks, error handling, etc.
│   │   ├── models/            # Database table definitions
│   │   ├── routes/            # URL paths (e.g. /api/products)
│   │   ├── seed/               # Sample data generator
│   │   ├── utils/             # Small reusable helper functions
│   │   ├── validators/        # Form input validation rules
│   │   ├── app.js             # Main Express app setup
│   │   └── server.js          # Starts the server
│   ├── tests/                 # Automated tests
│   ├── .env.example           # Template for your secret settings
│   └── package.json           # List of dependencies & scripts
│
├── frontend/                  # The website people see
│   ├── src/
│   │   ├── components/        # Reusable pieces (Navbar, ProductCard...)
│   │   ├── context/           # Shared app-wide data (login state, cart...)
│   │   ├── pages/              # Each full page (Home, Cart, Login...)
│   │   ├── services/           # Functions that call the backend API
│   │   ├── App.jsx             # Defines all page routes
│   │   └── main.jsx            # The entry point of the React app
│   ├── .env.example
│   └── package.json
│
├── .github/workflows/ci.yml   # Auto-checks your code on every GitHub push
├── docker-compose.yml         # Runs the whole app with one command (optional)
├── render.yaml                # Backend deployment settings for Render
└── README.md                  # You are here!
```

---

## 6. Step 1: Install the Tools You Need

You only need to do this **once** per computer.

### 6.1 Install Node.js (this also installs npm)
1. Go to **https://nodejs.org**
2. Download the **LTS** version (the button on the left, marked "Recommended for most users").
3. Run the installer and click "Next" through all the steps (default options are fine).
4. After it finishes, open a terminal and check it worked:
   ```bash
   node -v
   npm -v
   ```
   You should see version numbers like `v18.20.0` and `10.x.x`. If you see an error instead, restart your computer and try again.

### 6.2 Install Git
1. Go to **https://git-scm.com/downloads**
2. Download the version for your operating system and install it (default options are fine).
3. Check it worked:
   ```bash
   git --version
   ```
   You should see something like `git version 2.43.0`.

### 6.3 Install a Code Editor (recommended: VS Code)
1. Go to **https://code.visualstudio.com**
2. Download and install it for your operating system.
3. You'll use this to open the project folder and view/edit files.

### 6.4 Create a Free GitHub Account
1. Go to **https://github.com**
2. Click **Sign up** and follow the steps (you'll need an email address).
3. Verify your email when GitHub sends you a confirmation link.

You now have everything installed. ✅

---

## 7. Step 2: Get the Project Files

You have two options. Pick **Option A** if you downloaded a ZIP file of this project. Pick **Option B** if you're cloning it from GitHub.

### Option A — You have a ZIP file
1. Find the `ecommerce-app.zip` file you downloaded.
2. Right-click it and choose **Extract All** (Windows) or double-click it (Mac) to unzip it.
3. You'll now have a folder called `ecommerce-app`. Move it somewhere easy to find, like your Desktop.
4. Open VS Code, then go to **File → Open Folder**, and select the `ecommerce-app` folder.

### Option B — Cloning from GitHub
1. Open a terminal.
2. Navigate to where you want the project to live, for example your Desktop:
   ```bash
   cd Desktop
   ```
3. Run:
   ```bash
   git clone https://github.com/<your-username>/ecommerce-app.git
   cd ecommerce-app
   ```

Either way, you should now be "inside" the `ecommerce-app` folder. You can confirm this by running:
```bash
ls
```
(or `dir` on Windows Command Prompt). You should see folders named `backend`, `frontend`, and a file named `README.md`.

---

## 8. Step 3: Create a Free MongoDB Database

Your app needs somewhere to permanently store users, products, and orders. We'll use **MongoDB Atlas**, which is free.

1. Go to **https://www.mongodb.com/cloud/atlas/register** and create a free account (you can sign up with Google).
2. After signing in, click **"Build a Database"**.
3. Choose the **FREE (M0)** plan, then pick any cloud provider and a region close to you. Click **Create**.
4. You'll be asked to create a database user:
   - Username: choose something simple, e.g. `shopease_admin`
   - Password: click **Autogenerate Secure Password**, then **copy and save it somewhere safe** — you'll need it in a moment.
   - Click **Create User**.
5. Under "Where would you like to connect from?", click **Add My Current IP Address**. (For learning purposes, you can also click "Allow Access from Anywhere" — just know this is less secure for real production apps.)
6. Click **Finish and Close**.
7. On the Database page, click **Connect** on your new cluster.
8. Choose **Drivers**, then select **Node.js** as the driver.
9. You'll see a connection string that looks like this:
   ```
   mongodb+srv://shopease_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
10. **Copy this string.** Replace `<password>` with the real password you saved in step 4. Also add a database name before the `?`, like this:
    ```
    mongodb+srv://shopease_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
    ```
    (Notice `/ecommerce` was added — this tells MongoDB to create/use a database called "ecommerce".)
11. **Save this full string somewhere** — you'll paste it into a file in the next step.

---

## 9. Step 4: Set Up the Backend (Server)

### 9.1 Open a terminal in the `backend` folder
```bash
cd backend
```
(If you're not already inside the `ecommerce-app` folder, first run `cd path/to/ecommerce-app` then `cd backend`.)

### 9.2 Install the backend's dependencies
This downloads all the code packages the backend needs (Express, Mongoose, etc.):
```bash
npm install
```
This may take 1–3 minutes. You'll see a progress bar and then it will finish with no errors. A new folder called `node_modules` will appear — that's normal, it's just storing the downloaded packages.

### 9.3 Create your `.env` file
The `.env` file holds your secret settings (database password, JWT secret, etc.) — it is never uploaded to GitHub for security reasons.

1. Find the file `.env.example` inside the `backend` folder.
2. Make a copy of it and rename the copy to exactly `.env` (no other text).
   - On Mac/Linux, you can do this with a command:
     ```bash
     cp .env.example .env
     ```
   - On Windows Command Prompt:
     ```bash
     copy .env.example .env
     ```
3. Open the new `.env` file in VS Code.
4. Find the line that starts with `MONGO_URI=` and replace everything after the `=` with the connection string you saved in **Step 3**. It should look like:
   ```
   MONGO_URI=mongodb+srv://shopease_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
   ```
5. Find the line `JWT_SECRET=` and replace the value with any long random string of letters and numbers, for example:
   ```
   JWT_SECRET=my_super_secret_key_12345_change_this
   ```
6. Leave the other lines (`CLOUDINARY_...`, `EMAIL_...`) as they are for now — they're optional and explained later in this guide.
7. **Save the file.**

### 9.4 Add some sample data (recommended)
This creates a ready-made admin account and some sample products so the app isn't empty:
```bash
npm run seed
```
If it works, you'll see a message like:
```
Data imported successfully!
-----------------------------------
Admin login: admin@shopease.com / admin123
User login:  john@example.com / user1234
-----------------------------------
```
**Write down these login details** — you'll use them to test the app.

> ❌ If you see an error instead (like "MongoServerError" or "connection failed"), double check your `MONGO_URI` in the `.env` file — this is the #1 cause of problems. See the [Troubleshooting](#19-troubleshooting--common-errors-and-fixes) section.

### 9.5 Start the backend server
```bash
npm run dev
```
You should see:
```
Server running in development mode on port 5000
API docs available at http://localhost:5000/api-docs
MongoDB Connected: cluster0.xxxxx.mongodb.net
```
This means your backend is alive and running! **Leave this terminal window open** — closing it stops your server.

To check it's really working, open your web browser and visit:
```
http://localhost:5000/api/health
```
You should see something like `{"success":true,"message":"API is healthy"}`.

---

## 10. Step 5: Set Up the Frontend (Website)

Now we'll start the part people actually see. **Open a brand new terminal window** (don't close the backend one — it needs to keep running).

### 10.1 Navigate to the frontend folder
From the main `ecommerce-app` folder:
```bash
cd frontend
```

### 10.2 Install the frontend's dependencies
```bash
npm install
```
Again, this takes a minute or two.

### 10.3 Create your `.env` file
```bash
cp .env.example .env
```
(or `copy .env.example .env` on Windows)

Open the new `.env` file. It should contain:
```
VITE_API_BASE_URL=http://localhost:5000/api
```
This tells the website where to find your backend. Since your backend is running on port 5000 (from Step 4), you can leave this exactly as it is for local development. Save the file.

### 10.4 Start the frontend
```bash
npm run dev
```
You'll see something like:
```
VITE v5.x.x  ready in 400 ms
➜  Local:   http://localhost:5173/
```

---

## 11. Step 6: Open and Test the App

1. Open your web browser.
2. Go to: **http://localhost:5173**
3. You should see the ShopEase homepage! 🎉

### Try these things to make sure everything works:
1. Click **Sign up** and create a new account, OR click **Log in** and use the demo account from Step 4:
   - Email: `admin@shopease.com`
   - Password: `admin123`
2. Click **Shop** to browse products.
3. Click a product, then click **Add to Cart**.
4. Click the cart icon (top right) and go through **Checkout**.
5. Fill in a fake shipping address and click **Place Order**.
6. Go to **My Orders** to see your order with its status timeline.
7. If you're logged in as the admin account, click your name (top right) → **Admin Dashboard** to see the admin panel, manage products, and view analytics charts.

If all of this works, congratulations — you have a fully running full-stack application! 🥳

### How to stop the app
In each terminal window (backend and frontend), press `Ctrl + C` to stop the server.

### How to start it again later
Each time you want to run the app again:
```bash
# Terminal 1
cd ecommerce-app/backend
npm run dev

# Terminal 2 (new window)
cd ecommerce-app/frontend
npm run dev
```
You do **not** need to run `npm install` or `npm run seed` again unless you delete the `node_modules` folder or want to reset your data.

---

## 12. Step 7: (Optional) Image Uploads with Cloudinary

This step is **optional**. Without it, you can still add products using direct image URLs (e.g. pasting a link from Unsplash). With Cloudinary, admins can upload image files directly from their computer.

1. Go to **https://cloudinary.com** and sign up for a free account.
2. After logging in, you'll land on your **Dashboard**, which shows:
   - Cloud Name
   - API Key
   - API Secret
3. Open `backend/.env` and fill in:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. Save the file and restart the backend (`Ctrl + C` then `npm run dev` again).

---

## 13. Step 8: (Optional) Email Notifications

This step is **optional**. Without it, the app still works perfectly — it just won't send order confirmation emails (it will only log a warning in the terminal).

If you want real emails (using a Gmail account as an example):

1. Go to your Google Account → **Security**.
2. Turn on **2-Step Verification** if it isn't already on.
3. Go to **https://myaccount.google.com/apppasswords**
4. Create a new "App Password" (choose "Mail" as the app).
5. Google will give you a 16-character password — copy it.
6. Open `backend/.env` and fill in:
   ```
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=the_16_character_app_password
   EMAIL_FROM="ShopEase <your_email@gmail.com>"
   ```
7. Save and restart the backend.

---

## 14. Running Tests

The backend includes automated tests that check your code is working correctly, without touching your real database.

```bash
cd backend
npm test
```

> ℹ️ The first time you run this, it needs to download a small MongoDB test program — this requires an internet connection and may take a minute. After that it will be fast.

You should see a summary like:
```
Tests: 11 passed, 11 total
```

---

## 15. How to Upload This Project to GitHub

This section walks you through putting your code on GitHub from scratch, step by step.

### 15.1 Tell Git who you are (only needed once per computer)
```bash
git config --global user.name "Your Name"
git config --global user.email "your_email@example.com"
```

### 15.2 Create a new empty repository on GitHub
1. Go to **https://github.com** and log in.
2. Click the **+** icon in the top-right corner → **New repository**.
3. Fill in:
   - **Repository name:** `ecommerce-app` (or any name you like)
   - **Description:** (optional) "Full-stack MERN e-commerce app"
   - **Public or Private:** choose Public if you want it on your resume/portfolio
   - **Important:** do **NOT** check "Add a README file", "Add .gitignore", or "Choose a license" — leave all checkboxes unticked, since this project already has those files.
4. Click **Create repository**.
5. GitHub will show you a page with some commands and a URL like:
   ```
   https://github.com/<your-username>/ecommerce-app.git
   ```
   Keep this page open — you'll need that URL in a moment.

### 15.3 Turn your project folder into a Git repository
Open a terminal in your main `ecommerce-app` folder (the one containing both `backend` and `frontend`):
```bash
cd path/to/ecommerce-app
git init
```
This creates a hidden `.git` folder that starts tracking changes.

### 15.4 Check that secret files won't be uploaded
This project already includes a `.gitignore` file that tells Git to **never** upload your `.env` files or `node_modules` folders (which are huge and contain your secrets). You don't need to do anything here — just know it's already protected. You can double check by running:
```bash
git status
```
and confirming you do **not** see `backend/.env` or `frontend/.env` listed (only `.env.example` files should appear, which is correct and safe).

### 15.5 Add and commit your files
"Adding" tells Git which files to track. "Committing" saves a snapshot with a message describing what you did.
```bash
git add .
git commit -m "Initial commit - ShopEase e-commerce app"
```
You'll see a list of files that were added.

### 15.6 Connect your local folder to the GitHub repository
Using the URL from step 15.2:
```bash
git remote add origin https://github.com/<your-username>/ecommerce-app.git
```
Replace `<your-username>` with your actual GitHub username.

### 15.7 Rename your branch to `main` (if needed) and push
```bash
git branch -M main
git push -u origin main
```
The first time you push, GitHub may open a browser window asking you to log in and authorize Git — follow the prompts and sign in with your GitHub account.

### 15.8 Confirm it worked
Refresh your repository page on GitHub (`https://github.com/<your-username>/ecommerce-app`). You should now see all your project files there, including `backend/`, `frontend/`, and this `README.md`. 🎉

### 15.9 Making future changes
Whenever you edit your code later and want to update GitHub:
```bash
git add .
git commit -m "Describe what you changed here"
git push
```
That's the whole cycle: **add → commit → push**. Do this every time you make changes you want to save online.

---

## 16. Docker Setup (Optional, Advanced)

If you have **Docker Desktop** installed (https://www.docker.com/products/docker-desktop), you can run the entire app — database, backend, and frontend — with a single command, without manually running `npm install` in each folder.

From the main `ecommerce-app` folder:
```bash
docker-compose up --build
```
This starts:
- MongoDB on `localhost:27017`
- Backend API on `localhost:5000`
- Frontend on `localhost:5173`

To stop everything, press `Ctrl + C`, then run:
```bash
docker-compose down
```

---

## 17. Deploying to the Internet (Vercel + Render)

Once your code is on GitHub (Section 15), you can put it live on the internet for free.

### 17.1 Deploy the Backend to Render
1. Go to **https://render.com** and sign up (you can use your GitHub account to sign in instantly).
2. Click **New +** → **Web Service**.
3. Connect your GitHub account and select your `ecommerce-app` repository.
4. Fill in the settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node src/server.js`
5. Scroll down to **Environment Variables** and add the same variables from your `backend/.env` file (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, etc.) — type them in manually, one by one, using **Add Environment Variable**.
6. Click **Create Web Service**. Wait a few minutes for it to build and deploy.
7. Once it's live, Render gives you a URL like `https://ecommerce-backend-xxxx.onrender.com`. **Copy this URL.**

### 17.2 Deploy the Frontend to Vercel
1. Go to **https://vercel.com** and sign up using your GitHub account.
2. Click **Add New** → **Project**.
3. Select your `ecommerce-app` repository and click **Import**.
4. When asked for the **Root Directory**, choose `frontend`.
5. Under **Environment Variables**, add:
   ```
   VITE_API_BASE_URL = https://ecommerce-backend-xxxx.onrender.com/api
   ```
   (use the real Render URL you copied in step 17.1, adding `/api` at the end)
6. Click **Deploy**. After a minute, Vercel gives you a live URL like `https://ecommerce-app.vercel.app`.

### 17.3 Final connection step
1. Go back to your Render backend's **Environment Variables**.
2. Update `CLIENT_URL` to your new Vercel URL (e.g. `https://ecommerce-app.vercel.app`) — this allows your frontend to securely talk to your backend.
3. Save — Render will automatically redeploy.

Your app is now live for the whole world to use! 🌍

---

## 18. API Documentation

Once your backend is running, visit this URL in your browser for interactive API documentation (generated automatically):
```
http://localhost:5000/api-docs
```

### Quick Reference

**Auth**
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login & receive JWT |
| GET | `/api/auth/profile` | Private | Get current user's profile |
| PUT | `/api/auth/profile` | Private | Update name/password |

**Products**
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/products` | Public | List products (search, category, sort, pagination) |
| GET | `/api/products/categories` | Public | List distinct categories |
| GET | `/api/products/:id` | Public | Get a single product |
| POST | `/api/products` | Admin | Create a product |
| PUT | `/api/products/:id` | Admin | Update a product |
| DELETE | `/api/products/:id` | Admin | Delete a product |
| POST | `/api/products/:id/reviews` | Private | Add a review/rating |

**Cart**
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/cart` | Private | Get current user's cart |
| POST | `/api/cart/add` | Private | Add item to cart |
| PUT | `/api/cart/update` | Private | Update item quantity |
| DELETE | `/api/cart/remove` | Private | Remove item from cart |
| DELETE | `/api/cart/clear` | Private | Clear the cart |

**Orders**
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/orders` | Private | Place an order from the cart |
| GET | `/api/orders/my-orders` | Private | Get logged-in user's orders |
| GET | `/api/orders/:id` | Private | Get a single order |
| GET | `/api/orders` | Admin | Get all orders |
| PUT | `/api/orders/:id/status` | Admin | Update order/payment status |

**Users, Wishlist & Analytics**
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET / PUT / DELETE | `/api/users/:id` | Admin | Manage users |
| GET / POST / DELETE | `/api/wishlist` | Private | Manage wishlist |
| GET | `/api/analytics/summary` | Admin | Dashboard KPIs & chart data |

All responses follow this shape:
```json
{ "success": true, "data": { ... } }
```
or on error:
```json
{ "success": false, "message": "Error description" }
```

---

## 19. Troubleshooting — Common Errors and Fixes

| Problem | Likely Cause | How to Fix |
|---|---|---|
| `'npm' is not recognized` | Node.js isn't installed or terminal wasn't restarted | Reinstall Node.js, then close and reopen your terminal |
| `MongoServerError: bad auth` | Wrong username/password in `MONGO_URI` | Double-check the password you copied from MongoDB Atlas — re-copy it carefully, no extra spaces |
| `MongooseServerSelectionError` / connection timeout | Your IP isn't whitelisted in MongoDB Atlas | Go to Atlas → Network Access → Add your current IP (or "Allow access from anywhere" for testing) |
| `Error: listen EADDRINUSE: address already in use :::5000` | Something is already using port 5000 | Close other terminals running the backend, or change `PORT` in `backend/.env` |
| Frontend loads but shows network errors / can't reach API | Backend isn't running, or `VITE_API_BASE_URL` is wrong | Make sure the backend terminal is still running and the URL in `frontend/.env` matches |
| `CORS error` in browser console | `CLIENT_URL` in backend `.env` doesn't match your frontend's URL | Set `CLIENT_URL=http://localhost:5173` locally, or your live Vercel URL in production |
| `npm install` hangs or fails | Slow/unstable internet connection | Try again, or run `npm cache clean --force` then `npm install` again |
| Login works but admin dashboard is empty/blocked | You're logged in as a regular user, not the admin | Log out and log back in with `admin@shopease.com` / `admin123` (after running `npm run seed`) |
| Git push asks for username/password and fails | GitHub no longer accepts plain passwords | Use the browser sign-in popup that appears, or set up a [Personal Access Token](https://github.com/settings/tokens) instead of a password |

---

## 20. Frequently Asked Questions

**Do I need to pay for anything?**
No. MongoDB Atlas, Cloudinary, Render, Vercel, and GitHub all have free tiers that are enough for this project.

**Do I need to keep my computer on for the website to stay live?**
No — only while running it locally for testing. Once deployed (Section 17), it runs on Render's and Vercel's servers, not your computer.

**What if I close my terminal by accident?**
Just reopen it, `cd` back into the `backend` or `frontend` folder, and run `npm run dev` again.

**Where do I change the admin password?**
Either log in as admin and use a "change password" feature if you add one, or edit `backend/src/seed/seeder.js` and re-run `npm run seed` (note: this wipes existing data).

**My changes aren't showing up in the browser.**
Make sure both `npm run dev` terminals are still running, and try a hard refresh (`Ctrl + Shift + R`).

---

## 21. License

This project is licensed under the **MIT License** — free to use for learning, portfolio, and commercial purposes.

---

Built with ❤️ as a full-stack engineering portfolio project. Good luck, and enjoy your new e-commerce app!