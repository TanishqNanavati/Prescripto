Prescripto - Doctor Appointment Booking System
Prescripto is a full-stack web application designed for booking doctor appointments online. It's built with a modern tech stack and includes both patient and admin functionalities.

Tech Stack:
Backend:

Node.js/Express - REST API server
MongoDB - NoSQL database via Mongoose
Cloudinary - Cloud storage for images
JWT - Authentication tokens
Bcrypt - Password hashing
Multer - File upload handling
Validator - Input validation
Frontend:

React 19 - UI framework
Vite - Build tool & dev server
React Router - Client-side navigation
Axios - HTTP requests
Tailwind CSS - Styling
React Toastify - Toast n
React Toastify - Toast notifications
Key Features:
For Patients:

Browse and search doctors by specialty
Book appointments
Manage their appointments
View and edit profile
Authentication (login/signup)
For Admins:

Manage doctors
Upload doctor profiles with images (via Cloudinary)
Manage appointments
Administrative dashboard
For Doctors:

Doctor-specific operations
Profile management
Architecture:
Modular structure with controllers, routes, models, and middleware
JWT-based authentication with role-based access (admin, doctor, user)
Image upload integration via Cloudinary
Responsive UI with Tailwind CSS