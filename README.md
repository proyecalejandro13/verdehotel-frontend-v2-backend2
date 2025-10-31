VerdeHotel Frontend v2
=====================

This scaffold is an enhanced Angular frontend ready to connect to your backend at http://localhost:8091.

Features:
- Auth (login/register) with JWT, AuthGuard and RoleGuard
- Admin CRUDs for Hoteles and Habitaciones (Material dialogs & forms)
- User booking flow with simulated checkout modal
- Comments system (post & list)
- PDF invoice generation (jspdf) and Excel export (xlsx)
- Material + TailwindCSS ready, dark mode toggle
- Proxy config for local API

Integration steps:
1. Copy the `src/` folder into your Angular project's src/ (merge with existing code).
2. Merge dependencies from package.json and run `npm install`.
3. Ensure backend endpoints exist at http://localhost:8091:
   - /api/auth/login, /api/auth/register
   - /api/hoteles, /api/habitaciones, /api/reservas, /api/comentarios
4. Run with `npm start` (uses proxy.conf.json to redirect /api to backend).
