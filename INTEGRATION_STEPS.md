Integration steps:
1. Copy the `src/` folder into your Angular project's src/ (merge files into your project).
2. Ensure package.json dependencies are merged and run `npm install`.
3. Ensure backend endpoints exist at http://localhost:8091/api as described.
4. Run `npm start` to launch the frontend (uses proxy.conf.json).
5. Login with a real user from your backend (or register).
6. Visit /admin (requires ADMIN role) and /reservas (requires login).
Notes:
- PDF generation uses jspdf & jspdf-autotable.
- Excel export uses xlsx.
