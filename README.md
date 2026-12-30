
# Developer Guide for WWRG Website

Welcome to the WWRG website project! This guide provides instructions for developers on how to set up the project, make changes, and collaborate effectively.

## Getting Started

### Cloning the Repository

1. **Clone the Repository**

   Clone the main branch of the repository to your local machine:

   ```bash
   git clone -b main https://github.com/Whitewater-Research-Group/website.git
   ```

   

### Setting Up the Project

1. **Install Dependencies**

   Install the required npm dependencies:

   ```bash
   npm install
   ```

2. **Run the Development Server**

   Start the development server using Vite:

   ```bash
   npm run dev
   ```

   This will start the Vite development server and open the project in your default browser. The app will automatically reload when you make changes to the code.

### Making Changes

1. **Create a New Branch**

   Before making any changes, create a new branch from the main branch. This helps keep the main branch clean and makes it easier to manage feature development or bug fixes.

   ```bash
   git checkout -b your-branch-name
   ```

   Replace `your-branch-name` with a descriptive name for your branch.

2. **Make Your Changes**

   Work on the project as needed. Ensure that you follow the project's coding standards and best practices.

3. **Commit Your Changes**

   After making changes, commit them to your branch:

   ```bash
   git add .
   git commit -m "Description of your changes"
   ```

4. **Push Your Changes**

   Push your branch to the remote repository:

   ```bash
   git push origin your-branch-name
   ```

### Pull Requests

- **Create a Pull Request (PR)**

  Once you’ve pushed your changes, create a pull request from your branch to the `main` branch on the repository. This will allow others to review and merge your changes.

## Additional Information

- **Project Documentation**

  Refer to the project’s architecture for detailed information on project structure, development guidelines, and other relevant details.

## Deployment (Easypanel)

This project is configured for seamless deployment on **Easypanel** using Docker and Nginx, with built-in support for React Router client-side routing.

### Prerequisites
Ensure the following files are committed to the root of your repository:
- `Dockerfile` (multi-stage Vite build + Nginx server)
- `nginx.conf` (SPA fallback routing configuration)
- `.dockerignore`

### Setup Steps
1. **Create Service:** In your Easypanel project, click **+ Service** → **App**.
2. **Connect Source:** Under the **Source** tab, connect your Git repository and select your target branch. *(Optional: Enable **Auto Deploy** for automatic updates on push).*
3. **Configure Build:** Under the **Build** tab, select **Dockerfile** and set the path to `./Dockerfile`.
4. **Set Domain & Port:** Under the **Domains** tab, attach your domain and ensure the internal container port is set to **`80`**.
5. **Deploy:** Click **Deploy** to build and launch the site.

> **Note:** If your app uses `VITE_*` environment variables, add them under the **Environment** tab in Easypanel before triggering a build.


## Content Management (Self-Hosted Decap CMS)

This project uses **Decap CMS** with a self-hosted GitHub OAuth provider on **Easypanel**, allowing authorized staff to edit site content and upload images at `/admin` without touching code or managing a database.

### 1. Project Structure
Editable content is decoupled from React components and stored as JSON files inside `src/content/`:
- `public/admin/index.html` — Loads the Decap CMS admin interface.
- `public/admin/config.yml` — Defines editable collections, fields, and media paths.
- `public/uploads/` — Stores uploaded images (such as researcher photos and banners).
- `src/content/` — Holds editable JSON data files (e.g., `home.json`, `about.json`).

### 2. Create a GitHub OAuth App
1. Go to **GitHub → Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Fill in the application details:
   - **Application name:** `WWRG Website CMS`
   - **Homepage URL:** `https://your-website-domain.com`
   - **Authorization callback URL:** `https://your-website-domain.com`
3. Click **Register application** and copy the **Client ID** and **Client Secret**.

### 3. Deploy the OAuth Proxy on Easypanel
1. In your Easypanel project, click **+ Service** → **App**.
2. Under the **Source** tab, select **Docker Image** and enter:
   ```text
   vencax/netlify-cms-github-oauth-provider:latest
   ```
3. Under the **Environment** tab, add your GitHub OAuth credentials:
   ```env
   OAUTH_CLIENT_ID=your_github_client_id
   OAUTH_CLIENT_SECRET=your_github_client_secret
   ```
4. Under the **Domains** tab, attach your OAuth subdomain (`https://your-website-domain.com`) pointing to port **`3000`**, then click **Deploy**.

### 4. Configure CMS & Nginx Routing
1. Update `base_url` in `public/admin/config.yml` to match your OAuth proxy domain:
   ```yaml
   backend:
     name: github
     repo: Whitewater-Research-Group/website
     branch: main
     base_url: https://your-website-domain.com
   ```
2. Ensure `nginx.conf` routes `/admin` cleanly before the React SPA fallback:
   ```nginx
   location /admin {
       try_files uri uri/ /admin/index.html;
   }
   ```

### 5. Granting Staff Access
1. Add staff members as collaborators with **Write** access under **Repository Settings → Collaborators & teams**.
2. Staff can sign in at `https://your-website-domain.com` using their GitHub accounts. Saving changes automatically commits updates to `main` and triggers an Easypanel rebuild.
