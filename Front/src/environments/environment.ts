export const environment = {
  production: false,
  // Base URL of the backend API. Endpoints are built as `${apiUrl}/products`,
  // `${apiUrl}/auth/...` and `${apiUrl}/users/...` (the backend mounts those
  // routers without any extra prefix).
  //
  // Local backend (default):
  apiUrl: 'http://localhost:3000',
  //
  // Deployed backend on Vercel - the same API served behind an /api prefix.
  // Switch to this line to run the app against the deployed server:
  // apiUrl: 'https://beauty-ecommerce-backend.vercel.app/api',
};
