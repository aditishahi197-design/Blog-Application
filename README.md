# BlogSpace — Blog Application

A modern full-stack **Blog Application** built using the **MERN stack**. The application allows users to create, edit, publish, save drafts, and manage their blog posts through a clean and cozy user interface.

The application provides separate visibility for **Draft** and **Published** posts, ensuring that unpublished content remains private to the author and does not appear in the public story feed.

---

## 📌 Project Overview

The Blog Application is designed as a platform where registered users can write and manage their own stories while discovering published content from other users.

The application focuses on:

* ✍️ Creating blog posts
* 📝 Saving posts as drafts
* 🚀 Publishing completed posts
* 🔒 Keeping drafts private
* 🔎 Searching published stories
* 🗂️ Organizing posts by genre
* ✏️ Editing existing posts without losing their content
* 🗑️ Deleting posts
* 👤 Managing user-specific posts
* 📊 Viewing user dashboard information
* 📱 Responsive and modern UI

---

## ✨ Key Features

### 🔐 User Authentication

Users can:

* Register a new account
* Log in using their credentials
* Access their personal dashboard
* Create and manage their own posts

Authentication is handled through the backend using JWT-based authentication.

---

### 📝 Create Blog Posts

Authenticated users can create a new blog post with:

* Title
* Genre
* Rich-text content
* Cover image
* Draft / Published status

The editor provides a clean writing environment designed to make creating stories simple and comfortable.

---

### 🟠 Draft System

Posts can be saved as **Drafts** before they are ready for publishing.

Draft posts:

* Are visible only to their author
* Display a `DRAFT` status badge
* Do not appear in the public story feed
* Do not appear in search results for other users
* Can be edited and published later

This prevents unfinished content from being accidentally shown publicly.

---

### 🟢 Published Posts

When a post is marked as **Published**:

* It becomes visible in the public feed
* Other users can discover it
* It can appear in search results
* The post displays a `PUBLISHED` status badge

Only published posts are forwarded to the public discovery section.

---

### ✏️ Edit Existing Posts

Users can edit their previously created posts.

The edit functionality preserves existing:

* Title
* Genre
* Content
* Cover image
* Publication status

This prevents the previous blog data from being lost when opening a post for editing.

---

### 🗂️ Genre Organization

Posts can be organized into different genres.

The genre selector provides multiple categories instead of limiting users to only basic categories such as General and Lifestyle.

Genres help users organize and discover stories more easily.

---

### 🔎 Search

The application provides a search interface for discovering published stories.

Users can search for stories using relevant keywords.

Draft posts remain excluded from public search results.

---

### 👤 User Dashboard

The dashboard provides users with an overview of their blogging activity.

It includes:

* User information
* User name
* User email
* Total posts
* Published posts
* Draft posts
* User's own blog posts

The dashboard also provides actions for managing existing posts.

---

### 🎨 Modern User Interface

The application uses a warm, editorial-inspired design with:

* Cream backgrounds
* Paper-style cards
* Rounded components
* Playfair Display typography
* DM Sans typography
* Accent-based buttons
* Draft and Published badges
* Responsive layouts
* Clean navigation

The design is intended to create a comfortable environment for reading and writing stories.

---

## 🏗️ Technology Stack

### Frontend

* React.js
* React Router
* CSS
* React Quill / Quill Editor
* JavaScript
* HTML5

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* REST API

### Database

MongoDB is used to store:

* User accounts
* Blog posts
* Post metadata
* Genres
* Publication status

---

## 📂 Project Structure

```text
Blog-Application-MERN/
│
├── client/
│   ├── public/
│   │
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── index.js
│       └── styles/
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── README.md
└── package.json
```

> The exact folder names may vary depending on the current project structure.

---

## ⚙️ Prerequisites

Before running the project, make sure the following are installed:

* Node.js 18 or higher
* npm
* MongoDB
* Git
* A modern web browser

You can verify Node.js and npm using:

```bash
node -v
npm -v
```

Check MongoDB availability with your preferred MongoDB setup.

---

### 2. Install Backend Dependencies

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

### 4. Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend should start on:

---

### 5. Install Frontend Dependencies

Open another terminal and navigate to the frontend:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

---

### 6. Start the Frontend

```bash
npm start
```

---

## 🔄 Application Workflow

```text
                    ┌─────────────────┐
                    │      User       │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Register / Login│
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │    Dashboard    │
                    └────────┬────────┘
                             │
                 ┌───────────┴───────────┐
                 │                       │
                 ▼                       ▼
          ┌─────────────┐         ┌─────────────┐
          │ Create Post │         │ My Posts    │
          └──────┬──────┘         └──────┬──────┘
                 │                       │
                 ▼                       ▼
          ┌──────────────────────────────────┐
          │       Draft / Published          │
          └───────────────┬──────────────────┘
                          │
              ┌───────────┴───────────┐
              │                       │
              ▼                       ▼
        ┌───────────┐           ┌───────────┐
        │   Draft   │           │ Published │
        └─────┬─────┘           └─────┬─────┘
              │                       │
              │ Private               │ Public
              │                       │
              ▼                       ▼
        Author Only             Discover / Search
```

---

## 🔒 Draft vs Published

| Feature               | Draft   | Published   |
| --------------------- | ------- | ----------- |
| Author can view       | ✅       | ✅           |
| Author can edit       | ✅       | ✅           |
| Public users can view | ❌       | ✅           |
| Appears in Discover   | ❌       | ✅           |
| Appears in Search     | ❌       | ✅           |
| Status Badge          | `DRAFT` | `PUBLISHED` |

---

## 🌐 Main Application Pages

### Home / Discover

Displays published stories available to users.

Features:

* Story cards
* Genre information
* Author information
* Search
* Read More navigation

---

### Login

Allows existing users to authenticate.

---

### Register

Allows new users to create an account.

---

### Dashboard

Displays:

* Welcome section
* User information
* Post statistics
* User's posts
* Draft / Published status
* Edit action
* Delete action

---

### Create / Edit Post

Provides the blogging editor.

Users can:

* Enter a title
* Select a genre
* Write rich-text content
* Upload a cover image
* Save as draft
* Publish the post

---

### Blog Details

Displays a complete published story with:

* Cover image
* Title
* Author
* Genre
* Publication status
* Full content
* Available actions for the author

---

## 🔌 API Overview

The backend follows a RESTful API architecture.

Typical endpoints include:

```text
POST   /api/auth/register
POST   /api/auth/login

GET    /api/posts
GET    /api/posts/:id

POST   /api/posts
PUT    /api/posts/:id
DELETE /api/posts/:id
```

Authentication-protected endpoints require the appropriate JWT authentication token.

---

## 🗄️ Data Model

### User

```text
User
├── name
├── email
├── password
└── createdAt
```

### Blog Post

```text
BlogPost
├── title
├── content
├── genre
├── image
├── status
├── author
├── createdAt
└── updatedAt
```

The `status` field determines whether the post is:

```text
draft
```

or

```text
published
```

---

## 🛡️ Security

The application uses authentication and authorization mechanisms to protect user content.

Security considerations include:

* JWT-based authentication
* Protected post-management routes
* Author-based post access
* Password hashing
* Environment variables for sensitive configuration
* Draft visibility restricted to the author

---

## 📱 Responsive Design

The application supports different screen sizes.

Responsive layouts are provided for:

* Desktop
* Laptop
* Tablet
* Mobile

CSS media queries adjust:

* Navigation
* Blog grids
* Dashboard cards
* Editor layout
* Forms
* Footer
* Blog details

---

## 🧪 Testing the Application

After starting both frontend and backend:

### Test Registration

1. Open the application.
2. Navigate to Register.
3. Create a new account.
4. Log in using the created credentials.

### Test Draft

1. Open Create Post.
2. Enter a title and content.
3. Select a genre.
4. Select **Draft**.
5. Save the post.
6. Verify that it appears in your dashboard.
7. Verify that it does **not** appear in Discover.

### Test Publishing

1. Open the draft.
2. Edit the post.
3. Change status to **Published**.
4. Save the post.
5. Open Discover.
6. Verify that the story is now publicly visible.

### Test Editing

1. Open an existing post.
2. Click Edit.
3. Verify that the previous title, content, genre and image are retained.
4. Modify the required fields.
5. Save the post.

### Test Delete

1. Open My Posts.
2. Select a post.
3. Click Delete.
4. Verify that the post is removed.

---

## 🎯 Project Objectives

The main objectives of this project are to:

1. Develop a complete MERN-based web application.
2. Implement secure user authentication.
3. Provide a platform for creating and managing blogs.
4. Separate private drafts from publicly published stories.
5. Implement CRUD operations for blog posts.
6. Provide genre-based organization.
7. Implement search and discovery functionality.
8. Create a responsive and user-friendly interface.
9. Demonstrate REST API integration between frontend and backend.
10. Store and manage application data using MongoDB.

---
