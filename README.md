# StudyCircle

A website where students can create study sessions and browse available sessions.

## Project setup

Built using Express, express-generator, and EJS.

## Part 1 features

- Home page with the website name and original team logo
- Form to create a study session
- Table or dashboard showing saved sessions
## Create Study Session Feature

Contributor: Caleb Agyei (GitHub: Cable208)

### Overview
This feature allows students to create study sessions
and store the information in MongoDB Atlas.

### Implementation
- Created the study session form using HTML and EJS.
- Added fields for course, topic, date, time,
  location, and organizer.
- Implemented the POST /create route using Express.
- Added validation for required form fields.
- Created a Mongoose StudySession model.
- Connected the application to MongoDB Atlas.
- Tested saving and retrieving session data in Atlas.

### Files Modified
- views/create.ejs
- routes/index.js
- models/StudySession.js
- app.js
- package.json

### Database Configuration
The project uses MongoDB Atlas for cloud storage.

To run locally:
1. Run `npm install`.
2. Create a `.env` file in the project root.
3. Add `MONGODB_URI` with your authorized
   MongoDB Atlas connection string.
4. Run `npm start`.
5. Visit http://localhost:3000/create


---

## Part 2 - Authentication and Cloud Deployment

### Live Application

- Angular Frontend: https://studycircle-frontend-nx8o.onrender.com
- Express Backend: https://studycircle-api-irxp.onrender.com
- REST API: https://studycircle-api-irxp.onrender.com/api/sessions

### Technologies Used

- Angular and TypeScript
- Node.js and Express.js
- MongoDB Atlas and Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Render Cloud Hosting

### Application Features

- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Create, Read, Update and Delete study sessions.
- Protected Create, Update and Delete operations.
- Conditional Login and Logout navigation.
- Angular HTTP interceptors and route guards.
- Responsive user interface.
- Cloud-hosted frontend, backend and database.

### Caleb Agyei - Part 2 Contributions

- Developed the Express REST API for study session
  management.
- Implemented the MongoDB User model.
- Implemented registration and login endpoints.
- Integrated password hashing and JWT authentication.
- Developed authentication middleware to protect
  Create, Update and Delete operations.
- Integrated Angular login and registration components.
- Implemented the Angular authentication service
  and HTTP interceptor.
- Configured route guards and conditional navigation.
- Restricted session management controls to
  authenticated users.
- Configured CORS and production API endpoints.
- Deployed the Express backend and Angular frontend
  using Render.
- Configured MongoDB Atlas network access.

### Gehad Mohamed - Part 2 Contributions

- Created the project planner to organize tasks and track progress.
- Set up the Angular frontend project.
- Migrated existing EJS pages into Angular components.
- Configured Angular routing and page navigation.
- Maintained the original StudyCircle design.
- Developed the home, create, study groups, and edit components.
- Created the Angular service to communicate with the REST API.
- Implemented frontend CRUD functionality.
- Implemented two-way data binding and form validation.
- Designed a responsive interface for desktop and mobile devices.
- Tested frontend and backend integration.
- Troubleshot application errors and functionality issues.
- Contributed to project documentation.


### Cloud Architecture

Angular Frontend (Render Static Site)
    |
    | HTTPS / REST API / JWT
    |
Express Backend (Render Web Service)
    |
    | Mongoose
    |
MongoDB Atlas (Cloud Database)

### Local Installation

Install the backend dependencies:

    npm install

Create a .env file in the project root:

    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret

Start the backend:

    npm start

Open a separate terminal and start Angular:

    cd frontend
    npm install
    npm start

Local frontend: http://localhost:4200

Local backend: http://localhost:3000

Environment variables and credentials must not
be committed to the repository.

### References and Learning Resources

#### Course Resources

- INFR3120U lecture materials and class demonstrations.

- INFR3120 Class Project:
  https://github.com/Munieb09/INFR3120ClassProject

- W3Schools Angular Introduction:
  https://www.w3schools.com/angular/angular_intro.asp

- AngularJS Introduction:
  https://docs.angularjs.org/guide/introduction

#### Angular Documentation

- HTTP Interceptors:
  https://angular.dev/guide/http/interceptors

- Route Guards:
  https://angular.dev/guide/routing/route-guards

- HTTP Client:
  https://angular.dev/guide/http/setup

- Angular Signals:
  https://angular.dev/guide/signals

- Template-Driven Forms:
  https://angular.dev/guide/forms/template-driven-forms

- ActivatedRoute: https://angular.dev/api/router/ActivatedRoute
  
- ChangeDetectorRef: https://angular.dev/api/core/ChangeDetectorRef
  
- Angular Control Flow: https://angular.dev/guide/templates/control-flow
  
- Angular Two-Way Binding: https://angular.dev/guide/templates/two-way-binding

#### Backend and Cloud Resources

- Express.js:
  https://expressjs.com/

- Mongoose:
  https://mongoosejs.com/docs/

- JSON Web Tokens:
  https://jwt.io/

- bcryptjs:
  https://www.npmjs.com/package/bcryptjs

- MongoDB Atlas:
  https://www.mongodb.com/docs/atlas/

- Render:
  https://render.com/docs

#### Supplementary Learning Resources

- Learning Partner - How to Use Angular Interceptor
  for JWT Token-Based Authentication:
  https://www.youtube.com/watch?v=o2J_p6mvHHQ
- CSS Media Queries: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries

#### Development Assistance

AI-assisted guidance was used to accelerate
implementation, debugging and deployment.

### Known Limitations

- Session management requires authentication but
  does not enforce individual session ownership.
- Logout removes the locally stored JWT.
- Existing dependency vulnerabilities require
  further review.
