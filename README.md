# BlogNest

## Reviewer quick start

Start with Node.js 24, npm and a running PostgreSQL server. After cloning the repository, open a terminal in the folder containing `package.json`.

1. Run `npm ci` to install dependencies.
2. Copy `.env.example` to `.env` unless you already have one. Use `Copy-Item .env.example .env` in PowerShell or `cp .env.example .env` on macOS and Linux.
3. Set `DATABASE_URL` to your local PostgreSQL connection string. Set `JWT_SECRET` and `JWT_REFRESH_SECRET` to different private values. Run the following command twice and use one result for each secret.

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

4. Run `npm run db:create` only if the database does not already exist.
5. Apply migrations, load the demo and start BlogNest.

   ```sh
   npm run db:migrate
   npm run db:seed
   npm run dev
   ```

### Demo logins

Open [Sign in](http://localhost:3000/login) and use either account. If the server prints a different port, use that port instead.

| Demo account | Email | Password | Posts |
| --- | --- | --- | --- |
| Ananya Rao | `ananya@example.com` | `BlogNest@123` | 10 |
| Kavin Das | `kavin@example.com` | `BlogNest@123` | 10 |

These credentials are public. Use them only in a local development database. The seed refuses to run with `NODE_ENV=production`.

**Try the demo** — Open **The library that opens before the city wakes** and choose **Load more comments** to try comment pagination. See the [two-account walkthrough](#try-comments-and-likes-with-two-accounts) to test likes and comment ownership.

## What this project does

BlogNest lets readers discuss posts. Anyone can read public posts and comments. Sign in to publish, comment, like posts and save bookmarks.

[Setup](#how-to-set-up-the-project) · [Database](#how-to-set-up-the-database) · [Run](#how-to-run-the-project) · [Login and tokens](#authentication-and-token-management) · [Rate limits](#rate-limiting) · [API](#api-details) · [Checks](#important-notes)

## Main features

- Read the newest posts first. Open a title to read the full post.
- Register, log in and log out.
- Write, edit and delete your own posts. Confirm before saving edits, deleting or logging out.
- Search your posts by title or content on your profile.
- Save posts to bookmarks and remove them later.
- Select the heart to like a post or remove your like. Each account can like a post once.
- Each post has one discussion. Only the comment author can delete a comment.
- Read comments beside the article on desktop or below it on mobile. **Load more comments** fetches the next 10, newest first.
- Use **Load more** to see more posts. Home and Profile request 10 at a time. Saved requests 20.
- Use the bottom navigation on small screens. Use **Top** to scroll back up on Home and Profile.

## Tools and technologies used

| Tool | What it does here |
| --- | --- |
| Next.js 16.5.2 and React 19.3.1 | Build pages and handle API requests in the same project. |
| TypeScript and ESLint | Check types and flag coding issues. |
| CSS, Ant Design icons and React Loading Skeleton | Style the pages, show icons and display placeholders while data loads. |
| Axios | Sends requests from the browser to the API. |
| PostgreSQL, pg and Sequelize | Store data and run database queries. Sequelize CLI applies database changes. |
| bcryptjs and jsonwebtoken | Hash passwords and sign login tokens. A hash is a one-way value used to check a password. |
| Node.js test runner | Runs the database connection and rate limit tests. |

## Things needed before starting

- Node.js and npm. The commands below were checked with Node.js 24.22.1 and npm 11.19.1. This Node version can run the project's TypeScript tests directly.
- A running PostgreSQL server and an account that can create tables. To create a database, you also need permission to do so.
- A terminal open in the folder that contains `package.json`. The file copy command below uses PowerShell.

## How to set up the project

### Step 1. Install the packages

```sh
npm ci
```

This installs the versions in `package-lock.json`.

### Step 2. Create your local settings file

Skip the copy if you already have a `.env` file. Otherwise, run this in PowerShell.

```powershell
Copy-Item .env.example .env
```

You can also copy the file in your editor. Keep both files in the project root.

### Step 3. Fill in the settings

Edit `.env`. Replace the database placeholders and fill in both secret values. Use a different private value for each secret. Keep these values out of Git.

## Environment variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection address. Include the user, password, host, port and database name. The build, database commands and connection test need it. |
| `JWT_SECRET` | Yes for login | Signs and checks the short-lived access token used for protected requests. |
| `JWT_REFRESH_SECRET` | Yes for login | Signs and checks the refresh token used to renew a session. |
| `NODE_ENV` | Optional | Next.js sets the mode. In production the app marks the refresh cookie as secure. Leave this unset for normal use. |

The database settings accept `postgres://` and `postgresql://`. Encode special characters in the user name or password. For example, use `%40` for an `@` inside a password.

## How to set up the database

### Step 4. Create the database if needed

Check the database name in `DATABASE_URL` first. Skip this step if the database already exists.

```sh
npm run db:create
```

### Step 5. Apply the database changes

A migration is a file that changes the database structure. Run these commands in order.

```sh
npm run db:migrate
npm run db:status
```

All six migrations should show `up`. The app uses `users`, `blogs`, `refresh_tokens`, `bookmarks`, `comments` and `blog_likes`.

**Upgrading an existing database?** Run the same two commands. The latest migration combines all existing comments into one discussion per post.

## How to run the project

### Step 6. Start the development server

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) or use the address printed in the terminal. Stop the server with **Ctrl+C**.

### Run a production build locally

After setup, stop the development server before using the same port. Build first, then start the app.

```sh
npm run build
npm run start
```

## How to add sample data

Check that `DATABASE_URL` points to a local development database. After applying the migrations, run this command from the project root.

```sh
npm run db:seed
```

Start the app with `npm run dev` if needed, then use one of the [demo logins](#demo-logins).

On a fresh database, the seed creates 20 posts, 32 comments, 20 likes and 6 bookmarks. Running it again skips existing demo posts and preserves edits. It can recreate deleted demo posts. If a demo email belongs to a different account, the transaction rolls back.

### Try comments and likes with two accounts

1. Sign in as Ananya and open **The library that opens before the city wakes**. Choose **Load more comments** to read all 13 comments.
2. Open a private browser window and sign in as Kavin. Open the same post.
3. Leave a comment as Kavin and reload the post to check that it is saved.
4. Kavin already likes this post. Like it as Ananya, refresh and check that removing one like leaves the other in place.
5. Refresh the first window. Check that the post author can read the second account's comments and that only the second account sees their delete controls.

### End-to-end browser checklist

Use a fresh browser session for each demo account at desktop and phone widths. Use a unique title so you can delete just the post created during the check.

1. Sign in and select **Write a Blog** on desktop or **Write** in the mobile navigation.
2. Enter a title and body, publish the post and open it from Home. Check the saved text.
3. Select **Edit**, change both fields and confirm **Save changes**. The app returns to Profile. Open the edited post, reload it and check both changes.
4. Post a comment in **Blog comments**. Reload and check that the comment is still visible.
5. Delete the comment and reload. Check that the empty discussion appears.
6. Delete the temporary blog and confirm. Check that Profile opens and that the old post URL returns a missing-post message.

Both demo accounts passed this checklist in local Chrome at 1440 × 900 and in touch-enabled mobile emulation at 390 × 844. Physical phones and other browsers were outside this test. The browser checklist is separate from the Node.js tests below.

## Authentication and token management

**React keeps the access token in memory. The browser keeps the refresh token in a cookie.** The app does not save either token in `localStorage` or `sessionStorage`.

| Token | What it does | Where it is kept | Lifetime |
| --- | --- | --- | --- |
| Access token | Proves who you are when you call a protected API. | React state (`useState`) in [AuthContext.tsx](src/context/AuthContext.tsx). A React ref also holds the current value for API requests. | 15 minutes |
| Refresh token | Lets the browser get a new access token without asking for your password again. | The `refreshToken` cookie set by [auth.controller.ts](src/backend/controllers/auth.controller.ts). The database stores only a hash of the token. | 7 days |

[jwt.ts](src/backend/utils/jwt.ts) creates and checks both tokens. It sets their lifetimes.

### What happens when you use the app

1. **Log in.** [auth.service.ts on the server](src/backend/services/auth.service.ts) checks the password. On success, the server sends the access token in the JSON response and sets the refresh cookie. [AuthContext.tsx](src/context/AuthContext.tsx) saves the access token and loads your details from `GET /api/auth/me`.
2. **Make a protected request.** [axios.ts](src/api/axios.ts) adds `Authorization: Bearer <accessToken>` to private requests to this app. [auth.middleware.ts](src/backend/middleware/auth.middleware.ts) checks the token and passes the user ID to the controller.
3. **Reload the page.** Reloading clears React memory. [AuthContext.tsx](src/context/AuthContext.tsx) calls `POST /api/auth/refresh` through [auth.service.ts in the browser](src/services/auth.service.ts). The browser sends the cookie automatically. If it is valid, the app gets a new access token and loads your profile again.
4. **Handle an expired access token.** When a private request gets HTTP 401, [axios.ts](src/api/axios.ts) checks whether another request already renewed the token. If needed, it asks for a refresh. Requests in the same app share one refresh while it is running. The app retries the original request once. If the refresh returns 401, the app clears the signed-in user and access token.
5. **Log out.** [AuthContext.tsx](src/context/AuthContext.tsx) clears the user and access token, waits for any refresh in progress, then calls `POST /api/auth/logout`. The server clears the cookie and revokes the supplied refresh token. An access token issued earlier can still work until it expires.

### How the refresh cookie works

[auth.controller.ts](src/backend/controllers/auth.controller.ts) sets these cookie options.

- `HttpOnly` keeps browser JavaScript from reading the cookie.
- `SameSite=Strict` keeps the browser from sending it on cross-site requests.
- `Path=/api/auth` limits it to the authentication routes.
- `Secure` is enabled in production. Use HTTPS there.

Each successful refresh replaces the old refresh token. This is called **token rotation**. [refresh-token.service.ts](src/backend/services/refresh-token.service.ts) checks the token and its database record. It revokes the old token and saves the new token's SHA-256 hash together in one database transaction. [refresh-token.repository.ts](src/backend/repositories/refresh-token.repository.ts) reads and updates the `refresh_tokens` table.

## Rate limiting

The server counts requests separately for each email or user ID. It does not use IP addresses for these limits.

| Action | Allowed in 60 seconds | First blocked request | Where the check runs |
| --- | --- | --- | --- |
| Log in | 5 attempts per email | 6th | [auth.controller.ts](src/backend/controllers/auth.controller.ts) calls `limitLogin` before checking the password. |
| Create a post | 10 requests per signed-in user ID | 11th | [blogs.controller.ts](src/backend/controllers/blogs.controller.ts) calls `limitBlogCreation` before saving the post. |

[rate-limit.middleware.ts](src/backend/middleware/rate-limit.middleware.ts) uses a **fixed window**. This means the first request that passes input validation starts a 60-second timer.

1. For login, the server trims spaces from the ends of the email, converts it to lowercase and uses its SHA-256 hash as the counter key. For posts, it uses the user ID from the access token.
2. Each allowed request counts, even if the password is wrong or saving the post fails. Requests rejected during input validation do not count.
3. Once the limit is reached, the server blocks further requests until the window ends. Blocked requests do not restart the timer.
4. A timer removes the expired counter. The next request starts a new window. Counters live in a JavaScript `Map` in server memory. Each server process has its own counters. Restarting it clears them.

For example, if the first login attempt is at 10:00:00 and the sixth is at 10:00:30, the user must wait 30 seconds. [errors.ts](src/backend/constants/errors.ts) returns HTTP 429 with the header `Retry-After: 30` and this JSON body.

```json
{"error":"Too many requests. Try again in 30 seconds."}
```

[rate-limit.test.ts](src/backend/middleware/rate-limit.test.ts) checks both limits, separate counters, the retry message and the login timer reset.

## API details

The API is part of the same app. The examples use paths relative to `http://localhost:3000`. Each example shows one possible result. IDs, names, dates and tokens are examples only.

- Send JSON bodies with `Content-Type: application/json`. A request with no JSON body below needs no body.
- **Public** means no login is needed. **Signed in** means send `Authorization: Bearer <accessToken>` using the token from login or refresh. **Owner** means the signed-in user who wrote the post. There are no separate role names.
- For cookie requests, keep the `refreshToken` cookie set by login. A browser sends it automatically on matching requests. Use a cookie jar if your API client needs one.
- Replace `{id}` and `{blogId}` with the actual ID from a response. IDs use the UUID format, a long string of letters, numbers and hyphens.
- Replace `<your-password>` with your own password. Never share real tokens or passwords.

### List options

| Query field | Meaning |
| --- | --- |
| `page` | Page number, starting at 1. Defaults to 1 when paging is used. |
| `limit` | Posts per page, from 1 to 100. Defaults to 10 when paging is used. |
| `search` | Text to find in the title or content. Letter case does not matter. Available for blog and author lists. |

For `GET /api/blogs` and `GET /api/blogs/me`, omit both `page` and `limit` to receive a plain array of all matches. Supply either field to receive a page with a total. Author and bookmark lists always return a page. Bookmarks are ordered by the time they were saved, newest first.

### Account rules

Registration needs a name and email of up to 255 characters each. Use a valid email. A password needs at least five characters, with an uppercase letter, a lowercase letter, a number and a symbol. It must fit within 72 bytes. Some characters take more than one byte.

See [Rate limiting](#rate-limiting) for login and publishing limits and the HTTP 429 response.

### POST /api/auth/register

**Public.** Send `name`, `email` and `password`. The API creates the account. The registration page then tries to log in.

```http
POST /api/auth/register
Content-Type: application/json

{"name":"Sam","email":"sam@example.com","password":"<your-password>"}
```

Success (201)

```json
{
  "message": "Registration successful",
  "user": {
    "id": "11111111-1111-4111-8111-111111111111",
    "name": "Sam",
    "email": "sam@example.com"
  }
}
```

Example error (409) `{"error":"Email already registered."}`

### POST /api/auth/login

**Public.** Send `email` and `password`. The response also sets the refresh cookie.

```http
POST /api/auth/login
Content-Type: application/json

{"email":"sam@example.com","password":"<your-password>"}
```

Success (200)

```json
{
  "message": "Login successful",
  "accessToken": "<accessToken>"
}
```

Example error (401) `{"error":"Invalid email or password."}`

### GET /api/auth/me

**Signed in.** Get your ID, name and email.

```http
GET /api/auth/me
Authorization: Bearer <accessToken>
```

Success (200)

```json
{
  "user": {
    "id": "11111111-1111-4111-8111-111111111111",
    "name": "Sam",
    "email": "sam@example.com"
  }
}
```

Example error (401) `{"error":"Authentication required."}`

### POST /api/auth/refresh

**Valid refresh cookie required.** No access token is needed. This replaces the old cookie and returns a new access token.

```http
POST /api/auth/refresh
Cookie: refreshToken=<refreshToken>
```

Success (200)

```json
{
  "accessToken": "<accessToken>"
}
```

Example error (401) `{"error":"Invalid or expired refresh token."}`

### POST /api/auth/logout

**Public, cookie optional.** No access token is needed. Send the cookie to revoke the stored refresh token. The response clears the cookie.

```http
POST /api/auth/logout
Cookie: refreshToken=<refreshToken>
```

Success (200)

```json
{
  "message": "Logout successful"
}
```

Example error (500) `{"error":"Unable to revoke refresh token."}`

### GET /api/blogs

**Public.** List posts, newest first. Optional fields are `page`, `limit` and `search`.

```http
GET /api/blogs?page=1&limit=10&search=first
```

Success (200)

```json
{
  "blogs": [
    {
      "id": "22222222-2222-4222-8222-222222222222",
      "title": "First post",
      "content": "Hello from my blog.",
      "userId": "11111111-1111-4111-8111-111111111111",
      "createdAt": "2026-01-02T10:00:00.000Z",
      "updatedAt": "2026-01-02T10:00:00.000Z",
      "author": {
        "id": "11111111-1111-4111-8111-111111111111",
        "name": "Sam"
      }
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 1,
  "totalPages": 1
}
```

Example error (400) `{"error":"Use a positive page number and a limit from 1 to 100."}`

### GET /api/blogs/me

**Signed in.** List only your posts. Optional fields are `page`, `limit` and `search`.

```http
GET /api/blogs/me?page=1&limit=10
Authorization: Bearer <accessToken>
```

Success (200)

```json
{
  "blogs": [
    {
      "id": "22222222-2222-4222-8222-222222222222",
      "title": "First post",
      "content": "Hello from my blog.",
      "userId": "11111111-1111-4111-8111-111111111111",
      "createdAt": "2026-01-02T10:00:00.000Z",
      "updatedAt": "2026-01-02T10:00:00.000Z",
      "author": {
        "id": "11111111-1111-4111-8111-111111111111",
        "name": "Sam"
      }
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 1,
  "totalPages": 1
}
```

Example error (401) `{"error":"Authentication required."}`

### POST /api/blogs

**Signed in.** Send a nonblank `title` of up to 120 characters and nonblank `content`. The server gets the author ID from your access token.

```http
POST /api/blogs
Authorization: Bearer <accessToken>
Content-Type: application/json

{"title":"First post","content":"Hello from my blog."}
```

Success (201)

```json
{
  "id": "22222222-2222-4222-8222-222222222222",
  "title": "First post",
  "content": "Hello from my blog.",
  "userId": "11111111-1111-4111-8111-111111111111",
  "createdAt": "2026-01-02T10:00:00.000Z",
  "updatedAt": "2026-01-02T10:00:00.000Z"
}
```

Example error (400) `{"error":"A title (up to 120 characters) and content are required."}`

### GET /api/blogs/{id}

**Public.** Use a post ID in the path to read one post and its author.

```http
GET /api/blogs/22222222-2222-4222-8222-222222222222
```

Success (200)

```json
{
  "id": "22222222-2222-4222-8222-222222222222",
  "title": "First post",
  "content": "Hello from my blog.",
  "userId": "11111111-1111-4111-8111-111111111111",
  "createdAt": "2026-01-02T10:00:00.000Z",
  "updatedAt": "2026-01-02T10:00:00.000Z",
  "author": {
    "id": "11111111-1111-4111-8111-111111111111",
    "name": "Sam"
  }
}
```

Example error (404) `{"error":"Blog not found."}`

### PUT /api/blogs/{id}

**Owner.** Use the post ID in the path. Send both `title` and `content`. The same rules apply as when creating a post.

```http
PUT /api/blogs/22222222-2222-4222-8222-222222222222
Authorization: Bearer <accessToken>
Content-Type: application/json

{"title":"Updated post","content":"I added a sentence."}
```

Success (200)

```json
{
  "id": "22222222-2222-4222-8222-222222222222",
  "title": "Updated post",
  "content": "I added a sentence.",
  "userId": "11111111-1111-4111-8111-111111111111",
  "createdAt": "2026-01-02T10:00:00.000Z",
  "updatedAt": "2026-01-02T11:00:00.000Z"
}
```

Example error (403) `{"error":"Only the blog owner can do this."}`

### DELETE /api/blogs/{id}

**Owner.** Use the post ID in the path. Deleting a post also deletes its bookmarks, comments and likes.

```http
DELETE /api/blogs/22222222-2222-4222-8222-222222222222
Authorization: Bearer <accessToken>
```

Success (200)

```json
{
  "message": "Blog deleted."
}
```

Example error (403) `{"error":"Only the blog owner can do this."}`

### GET /api/authors/{id}

**Public.** Use the author ID in the path. Optional fields are `page`, `limit` and `search`. The public profile includes the ID, name and posts.

```http
GET /api/authors/11111111-1111-4111-8111-111111111111?page=1&limit=10
```

Success (200)

```json
{
  "author": {
    "id": "11111111-1111-4111-8111-111111111111",
    "name": "Sam"
  },
  "blogs": [
    {
      "id": "22222222-2222-4222-8222-222222222222",
      "title": "First post",
      "content": "Hello from my blog.",
      "userId": "11111111-1111-4111-8111-111111111111",
      "createdAt": "2026-01-02T10:00:00.000Z",
      "updatedAt": "2026-01-02T10:00:00.000Z",
      "author": {
        "id": "11111111-1111-4111-8111-111111111111",
        "name": "Sam"
      }
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 1,
  "totalPages": 1
}
```

Example error (404) `{"error":"Author not found."}`

### GET /api/bookmarks

**Signed in.** List your saved posts. Optional fields are `page` and `limit`.

```http
GET /api/bookmarks?page=1&limit=10
Authorization: Bearer <accessToken>
```

Success (200)

```json
{
  "blogs": [
    {
      "id": "22222222-2222-4222-8222-222222222222",
      "title": "First post",
      "content": "Hello from my blog.",
      "userId": "11111111-1111-4111-8111-111111111111",
      "createdAt": "2026-01-02T10:00:00.000Z",
      "updatedAt": "2026-01-02T10:00:00.000Z",
      "author": {
        "id": "11111111-1111-4111-8111-111111111111",
        "name": "Sam"
      }
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 1,
  "totalPages": 1
}
```

Example error (401) `{"error":"Authentication required."}`

### POST /api/bookmarks/{blogId}

**Signed in.** Use the post ID in the path to save it to your bookmarks.

```http
POST /api/bookmarks/22222222-2222-4222-8222-222222222222
Authorization: Bearer <accessToken>
```

Success (201)

```json
{
  "message": "Bookmark saved."
}
```

Example error (409) `{"error":"Blog already bookmarked."}`

### DELETE /api/bookmarks/{blogId}

**Signed in.** Use the post ID in the path to remove your bookmark. The post stays available.

```http
DELETE /api/bookmarks/22222222-2222-4222-8222-222222222222
Authorization: Bearer <accessToken>
```

Success (200)

```json
{
  "message": "Bookmark removed."
}
```

Example error (404) `{"error":"Bookmark not found."}`

### Comments

Use the blog ID in `/api/blogs/{id}/comments`. Reading is public. Creating and deleting comments require a bearer token.

| Request | Result |
| --- | --- |
| `GET /api/blogs/{id}/comments` | First 10 comments, newest first. |
| `GET /api/blogs/{id}/comments?offset=10` | Next 10 comments. |
| `POST /api/blogs/{id}/comments` | Creates a comment and returns it with author details (201). |
| `DELETE /api/comments/{commentId}` | Deletes your own comment (204). A missing comment or one owned by another user returns 404. |

The response contains `comments` and `total`. Start at offset 0 and advance by the number of rows returned until the offset reaches the total.

To post a comment, send this JSON body.

```json
{
  "content": "Could you share the spreadsheet template?"
}
```

The server trims the content and accepts 1 to 1,000 characters. It gets the author from the access token.

### Blog likes

| Request | Access | Result |
| --- | --- | --- |
| `GET /api/blogs/{id}/likes` | Public | Returns the count and whether the signed-in reader liked the post. Guests receive `liked: false`. |
| `POST /api/blogs/{id}/likes` | Signed in | Adds your like. Repeating the request leaves the count unchanged. |
| `DELETE /api/blogs/{id}/likes` | Signed in | Removes only your like. |

All three requests return the same response shape, for example `{"liked":true,"count":2}`. The database enforces one like per blog and user pair.

## Important design choices

| Choice | Benefit | Trade-off |
| --- | --- | --- |
| Separate controllers, services and repositories | Controllers handle requests, services apply app rules and repositories query the database. Each part has a clear job. | Following one request can involve several files. |
| Access tokens and refresh cookies | A short-lived token lets the app check who is making a request. A refresh cookie lets users stay signed in. | The browser must keep the cookie. The server must track and replace used refresh tokens. |
| Check ownership in the database query | An edit or deletion must match both the user ID and the post ID. | When nothing matches, the app makes another query to tell a missing post from a post owned by someone else. |
| Page numbers and a limit | The app can load small groups of posts. The database skips earlier rows to get the requested page. | Adding or deleting posts between requests can move items between pages. The app filters out repeated IDs when appending results. |
| Rate limits in server memory | The server can count requests without a database query. | Each server has its own counters. Restarting the server clears them. |

## Improvements for the future

- Add automated tests for sign-in, post ownership and loading more posts.
- Add a size limit for post content. The current check only requires nonblank text.
- Make paging the default for large lists after updating callers that expect a plain array.
- Test database indexes for the newest-first post order. An index can help the database find rows faster.

## Deployed link

TODO: Add deployed link (optional).

## Project folder structure

```text
app/
  api/                 API routes for accounts, authors, blogs, bookmarks, comments and likes
  blogs/               Create, read and edit pages
  bookmarks/           Saved posts
  login/               Login page
  profile/             Your posts and search
  register/            Registration page
  globals.css          Shared styles and mobile layouts
  layout.tsx           Shared page layout and navigation
  page.tsx             Home feed
public/                Images and icons
src/
  api/                 Axios setup and request retries
  backend/
    constants/         API error messages and status codes
    controllers/       Request and response handling
    database/          Database setup, migrations and connection test
      seeds/           Demo accounts, posts and discussions for local testing
    middleware/        Login checks, rate limits and rate limit tests
    models/            Database tables and their relationships
    repositories/      Database queries
    services/          Rules for accounts, posts, bookmarks, comments and likes
    utils/             Token and error helpers
    validators/        Request checks
  components/          Shared buttons, cards, navigation, dialogs and discussion panel
  context/             Signed-in user and session state
  hooks/               Loading and combining pages of posts
  services/            Browser calls to the API
  shared/              Password rules for the browser and server
```

## Important notes

- Keep `.env` private. Git ignores it. Share only `.env.example`.
- If the build says `Set DATABASE_URL`, check the root `.env` file before running the build again.
- See [Authentication and token management](#authentication-and-token-management) for cookie settings, HTTPS and logout behavior.

### Check the project locally

Run these from the project root after setup. The first command runs both test files. It needs a working database connection. The next two commands check code style and TypeScript types.

```sh
node --env-file=.env --test src/backend/database/sequelize.test.ts src/backend/middleware/rate-limit.test.ts
npm run lint
npx --no-install tsc --noEmit --incremental false
```
