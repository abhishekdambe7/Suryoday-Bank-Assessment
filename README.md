# Course Eligibility Portal

This is a frontend-only React application. Eligibility and submission history are provided by an in-browser mock REST-style API layer, not by a Spring Boot or SQL backend.

## Features

- Student registration with Redux Toolkit state management
- Persistent submission history
- Engineering, medicine, commerce, and humanities eligibility rules
- Alternative course recommendations
- Dedicated result and submission history screens
- Client-side validation and responsive UI
- Tailwind CSS utility-based responsive styling
- Light/dark theme toggle
- Recharts eligibility and course-application statistics on the history screen
- Promise-based mock `POST /students/check-eligibility`
- Promise-based mock `GET /students/history`
- localStorage persistence for submission history
