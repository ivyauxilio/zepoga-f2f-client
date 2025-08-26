# Zepoga Attendee - Documentation

## Project Overview

Zepoga Attendee is a Vue.js-based web application designed for event attendees to manage their participation in face-to-face (F2F) events. The platform facilitates meeting scheduling, event browsing, profile management, and networking among event participants.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Technology Stack](#technology-stack)
3. [Key Features](#key-features)
4. [Installation and Setup](#installation-and-setup)
5. [Authentication and Authorization](#authentication-and-authorization)
6. [Core Components](#core-components)
7. [API Integration](#api-integration)
8. [Deployment](#deployment)
9. [Troubleshooting](#troubleshooting)

## Project Structure

The project follows a standard Vue.js structure with the following main directories:

- **src/**: Contains the application source code
  - **components/**: Vue components organized by feature
  - **router/**: Vue Router configuration
  - **assets/**: Static assets like images and styles
- **static/**: Contains static files like images, CSS, and JavaScript
- **build/**: Webpack build configuration
- **config/**: Project configuration files
- **test/**: Unit and end-to-end tests

## Technology Stack

### Frontend
- **Vue.js 2.5.2**: JavaScript framework for building user interfaces
- **Vue Router 3.0.1**: Official router for Vue.js
- **Axios**: HTTP client for API requests
- **Bootstrap 5.2.3**: CSS framework for responsive design
- **Font Awesome 5.11.2**: Icon library
- **Moment.js**: Date manipulation library
- **Vue-izitoast**: Notification system
- **Vue-sweetalert2**: Alert and confirmation dialogs

### Backend Integration
- The application connects to a RESTful API backend using Axios
- API endpoints are configurable via environment settings

## Key Features

### 1. User Authentication
- Login and registration
- Password recovery
- Account verification
- Session management

### 2. Dashboard
- Overview of upcoming events
- Meeting requests management (received, sent, accepted, rejected)
- Information and announcements

### 3. Event Management
- Browse available events
- View event details including itinerary, sponsors, and delegates
- Bookmark events of interest

### 4. Meeting Management
- Schedule face-to-face meetings with other attendees
- Accept or reject meeting requests
- View meeting calendar
- Meeting notepad for taking notes during meetings

### 5. Profile Management
- Personal profile management
- Company profile management
- Team management

### 6. Messaging
- In-app messaging system
- Conversation tracking
- Unread message notifications

### 7. Time Slots
- Configure available time slots for meetings

## Installation and Setup

### Prerequisites
- Node.js (>= 6.0.0)
- npm (>= 3.0.0)

### Installation Steps

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd zepogaattendee
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure the API endpoint
   Edit the `src/main.js` file to set the correct API endpoint:
   ```javascript
   // Choose one of the following:
   axios.defaults.baseURL = 'https://localhost:44358'
   // axios.defaults.baseURL = 'https://api.zepoga.com'
   // axios.defaults.baseURL = 'https://staging.api.zepoga.com'
   // axios.defaults.baseURL = 'https://uat.api.zepoga.com'
   ```

4. Run the development server
   ```bash
   npm run dev
   ```

5. Build for production
   ```bash
   npm run build
   ```

## Authentication and Authorization

### Authentication Flow
1. Users log in with email and password
2. Upon successful authentication, the server returns a JWT token
3. The token is stored in localStorage and included in subsequent API requests
4. Session timeout is managed using Moment.js to track login time

### Route Protection
- Routes are protected using Vue Router navigation guards
- Routes with `meta: { requiresAuth: true }` require authentication
- Routes with `meta: { guest: true }` are accessible without authentication
- Profile completion status is checked for certain routes

## Core Components

### Layout Components
- **Nav.vue**: Top navigation bar with user profile dropdown
- **Sidebar.vue**: Side navigation menu with links to main features

### Authentication Components
- **Login.vue**: User login form
- **Register.vue**: User registration form
- **ForgotPassword.vue**: Password recovery
- **AccountVerification.vue**: Account verification process

### Main Feature Components
- **Dashboard.vue**: Main dashboard with upcoming events and meeting requests
- **Events.vue**: Event listing and details
- **EventDetail.vue**: Detailed view of a specific event
- **MeetingCalendar.vue**: Calendar view of scheduled meetings
- **MeetingNotepad.vue**: Notes for meetings
- **BookMark.vue**: Bookmarked events and profiles
- **Messages.vue**: Messaging interface

### Profile Management Components
- **MyAccount.vue**: User account settings
- **ManageProfiles.vue**: Profile management
- **CompanyProfile.vue**: Company profile view
- **ManageCompanyProfile.vue**: Company profile editing
- **Team.vue**: Team overview
- **ManageTeam.vue**: Team management

## API Integration

The application communicates with a backend API using Axios. Key API endpoints include:

- Authentication: `/Login`, `/Register`
- Profile Management: User profiles, company profiles
- Events: Event listings, details, and registration
- Meetings: Scheduling, accepting/rejecting, calendar
- Messaging: Conversations and messages

API requests include JWT authentication via the Authorization header:
```javascript
axios.defaults.headers.common['Authorization'] = 'Bearer ' + localStorage.getItem('jwt')
```

## Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

The production build creates optimized files in the `dist/` directory that can be deployed to any static file server.

### Environment Configuration
Different API endpoints can be configured for different environments by modifying the `axios.defaults.baseURL` in `main.js` or using environment variables.

## Troubleshooting

### Common Issues

1. **Authentication Problems**
   - Check if JWT token is valid and not expired
   - Verify that the API endpoint is correct
   - Clear localStorage and try logging in again

2. **API Connection Issues**
   - Verify the API endpoint configuration
   - Check network connectivity
   - Confirm CORS settings on the API server

3. **Build Errors**
   - Ensure all dependencies are installed correctly
   - Check for version conflicts in package.json
   - Verify Node.js and npm versions

### Support

For additional support, contact the development team at [support@zepoga.com](mailto:support@zepoga.com) or visit the [Zepoga support portal](https://support.zepoga.com).

---

*Documentation created on March 1, 2025*
