# TrackYou — Train. Transform. Tackle.

A full-stack fitness and wellness starter platform built with Node.js, Express, MongoDB Atlas and a responsive HTML/CSS/JavaScript frontend.

## Included features
- Premium responsive landing page with TrackYou branding
- Email/password registration and login with JWT
- Optional Google Identity Token verification endpoint (Google button needs client-side GIS setup; see below)
- Password reset email flow
- User dashboard
- Workout planner (create/list/delete)
- Progress measurements history
- BMI calculator (informational estimate)
- Food lookup by barcode using Open Food Facts and personal food log
- Camera pose landmark demos for body/workout scanning using MediaPipe
- Contact form, MongoDB message storage and SMTP email notifications
- Admin dashboard and protected admin APIs

## Requirements
- Node.js 18 or newer
- MongoDB Atlas account (or local MongoDB)
- Git
- Optional Gmail SMTP App Password for email notifications
- Optional Google OAuth Web Client ID

## Run locally (Windows)
1. Extract the ZIP.
2. Open the `TrackYou` folder in VS Code.
3. Open Terminal → Command Prompt (or CMD).
4. Install dependencies:
   ```cmd
   npm install
   ```
5. Copy `.env.example` to `.env`:
   ```cmd
   copy .env.example .env
   ```
6. Edit `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
7. Start the app:
   ```cmd
   npm run dev
   ```
   Or `npm start`.
8. Open http://localhost:5000

The server can start without MongoDB, but account, dashboard, logging and admin data features require a valid database connection.

## MongoDB Atlas setup
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and password.
3. In Network Access, allow your current IP for local development. For Render, add the appropriate Render outbound IP allowlist if available, or use `0.0.0.0/0` only if necessary and use a strong database password.
4. Copy the Node.js connection string and replace the username/password placeholders in `MONGODB_URI`.
5. Name the database `trackyou`.

## Contact email setup
The contact destination is set to `charan16114@gmail.com` by default. To actually deliver email:
1. Use a Gmail account to send mail (it may be separate from the recipient).
2. Enable 2-Step Verification and create a Google App Password.
3. Set `SMTP_USER` to the sender Gmail address and `SMTP_PASS` to its App Password in `.env`.
4. Keep `CONTACT_TO=charan16114@gmail.com`.
5. Restart the server and submit the Contact form.
Never put SMTP credentials in frontend JavaScript or commit `.env`.

If SMTP is not configured, messages are still stored in MongoDB and the form explains that email delivery is not configured.

## Google sign-in setup
The backend endpoint `/api/auth/google` verifies Google Identity Services ID tokens. For a production Google button:
1. Create a Web OAuth client in Google Cloud Console.
2. Add your local and deployed origins to Authorized JavaScript origins.
3. Set `GOOGLE_CLIENT_ID` in `.env` and Render.
4. Add the Google Identity Services script and render a button that obtains a credential, then POST `{ "credential": "<ID_TOKEN>" }` to `/api/auth/google`, saving the returned token/user with the same session convention used in `frontend/js/api.js`.
The included login button is a setup hint, not a completed Google widget; email/password login is ready to use.

## Admin access
Add your intended admin email to `ADMIN_EMAILS` in `.env` before registering that account. The registration route assigns the admin role only when the email matches this environment variable. Existing accounts need their role changed directly in MongoDB by the database owner if they were registered before setting this variable. Do not expose admin role editing to public users.

## GitHub push
Create an empty GitHub repository named `TrackYou`. From the project folder:
```cmd
git init
git add .
git commit -m "Initial TrackYou project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/TrackYou.git
git push -u origin main
```
If Git says `remote origin already exists`, use:
```cmd
git remote set-url origin https://github.com/YOUR-USERNAME/TrackYou.git
git push -u origin main
```
Do not commit `.env`. Confirm `.gitignore` is present.

## Deploy on Render
1. Push the project to GitHub.
2. In Render, choose **New → Web Service** and connect the TrackYou repository.
3. Runtime: Node.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `.env` in Render's Environment tab:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` (your Render service URL, e.g. `https://trackyou-xxxx.onrender.com`)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`
   - `GOOGLE_CLIENT_ID` if using Google sign-in
   - `ADMIN_EMAILS`
7. Deploy and open the Render URL.
8. Update Google OAuth authorized origins to include the Render URL.

## Scanner notes and limitations
- Camera features require HTTPS in production (Render provides HTTPS) or `localhost` in local development, and the user must grant camera permission.
- MediaPipe scripts are loaded from a CDN, so internet access is needed.
- These demos visualize pose landmarks; they do not provide medical diagnosis, body-fat estimates, certified exercise-form scoring, or clinical body measurements. No camera frames are sent to the server by these pages.
- Food lookup depends on Open Food Facts availability and barcode coverage. Nutrition values can be incomplete; review product labels.
- BMI is a basic adult screening calculation and should not be used alone to assess health.

## API routes
- `POST /api/auth/register`, `/login`, `/google`, `/forgot-password`, `/reset-password`
- `GET /api/auth/me`
- `GET/PATCH /api/users/me`
- `GET/POST/DELETE /api/workouts`
- `GET/POST /api/progress`
- `GET/POST /api/food`
- `POST /api/contact`
- Admin: `GET /api/admin/stats`, `/users`, `/messages`; `PATCH /api/admin/messages/:id`
- `GET /api/health`

## Important security notes
Use a unique long `JWT_SECRET`; keep `.env` private; configure HTTPS in production; use a trusted admin email; review privacy and consent requirements before collecting sensitive health-related information.
