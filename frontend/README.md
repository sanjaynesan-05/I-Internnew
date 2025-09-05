# I-INTERN Frontend (React + Vite)

This is the frontend for the I-INTERN Internship Portal, built with React, Vite, and Bootstrap. It provides a fast, modern UI for students and employers to manage internships, applications, and profiles.

## Features
- **Student Dashboard:** Track applications, view offers, search internships, and manage your profile.
- **Employer Dashboard:** Post internships, view applicants, and manage company profile.
- **Internship Search:** Smart search and recommendations for students.
- **Application Tracker:** Industry-standard, responsive tracker for student applications.
- **Offer Management:** Accept or withdraw offers with validation.
- **Responsive Design:** Mobile-friendly layouts and dynamic grids.
- **Authentication:** Role-based access for students, employers, and admins.
- **Blog, Resume Builder, and More:** Additional features for career growth.

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn
- Backend API running (see backend README)

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
- Starts the Vite development server with hot module replacement.
- Access the app at [http://localhost:5173](http://localhost:5173) (default Vite port).

### Production Build
```bash
npm run build
```
- Builds the app for production in the `dist` folder.

### Linting & Formatting
```bash
npm run lint
```
- Runs ESLint for code quality.

## Folder Structure
```
frontend/
├── public/                # Static assets
├── src/
│   ├── assets/            # Images, logos
│   ├── components/        # Reusable UI components
│   ├── context/           # React context providers
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Route pages (Dashboard, Profile, etc.)
│   ├── api.js             # API calls to backend
│   ├── App.jsx            # Main app component
│   ├── index.jsx          # Entry point
│   └── ...
├── package.json           # Project metadata and scripts
├── README.md              # Project documentation
└── ...
```

## Key Scripts
- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run lint` — Lint code

## Customization
- **Theme:** Edit CSS files in `src/pages/` and `src/components/` for branding and layout.
- **API Base URL:** Update `API_BASE_URL` in `src/api.js` to match your backend server.
- **Role Logic:** Adjust protected routes in `App.jsx` for custom access control.

## Deployment
- After building, deploy the `dist` folder to your preferred static hosting (Vercel, Netlify, etc.).
- Ensure your backend API is accessible to the frontend (CORS, network settings).

## Troubleshooting
- If you see 500 errors, check backend server logs and API endpoints.
- For frontend build errors, check terminal output and fix any syntax or import issues.

## License
MIT

## Credits
- Built with [React](https://react.dev/), [Vite](https://vitejs.dev/), [Bootstrap](https://getbootstrap.com/), and [Lucide Icons](https://lucide.dev/).

---
For backend setup and API documentation, see the `backend/README.md`.
