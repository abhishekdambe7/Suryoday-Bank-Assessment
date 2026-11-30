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

## Run

```bash
npm start
npm run build
npm test -- --watchAll=false
```

## Mock API behavior

Both mock endpoints are implemented in `src/mocks/studentMockApi.js`. Successful eligibility checks save complete submission records in localStorage under `courseEligibilitySubmissionHistory`.

## API configuration

Mock APIs are enabled by default. Set these variables in `.env.local` to connect to the Spring Boot API when it becomes available:

```env
REACT_APP_USE_MOCK_API=false
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

Restart the development server after changing environment variables. API endpoints are defined in `src/api/endpoints.js`. Axios request and response interceptors are configured in `src/api/axiosInstance.js`. The access-token provider keeps tokens in memory; no login or token-refresh endpoint is implemented.

## Styling

- Tailwind is configured in `tailwind.config.js`; utility styles are included from `src/index.css`.
- The theme toggle switches Tailwind's `dark:` styles across the application.

## Project layout

- `src/assets/` contains image assets.
- `src/components/common/`, `src/components/form/`, and `src/components/history/` contain reusable UI.
- `src/pages/` and `src/routes/` contain screens and route definitions.
- `src/api/` contains the Axios instance, endpoints, interceptors, and API services.
- `src/auth/` contains replaceable access-token management; `src/mocks/` contains mock API implementations.
- `src/components/history/EligibilityStatistics.jsx` displays Recharts statistics based on submission history.
- `src/hooks/useStudentForm.js` coordinates the form while Redux Toolkit remains the state source.
- `src/redux/` contains the store, slices, and selectors. A separate `StudentContext` is intentionally not used.
- `src/index.js` is the Create React App entry point.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
