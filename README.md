# Momentous - Countdown Timer PWA

A Progressive Web App for tracking countdown timers to important dates and events.

## Features

- **Date-based countdown timers**: Track years, months, and days until your important events
- **Progressive Web App**: Install on your phone and use offline
- **User authentication**: Secure user accounts and data
- **Responsive design**: Works great on desktop and mobile
- **Real-time updates**: Timers update automatically
- **Clean interface**: Beautiful, card-based timer display

## Getting Started

### Prerequisites
- Ruby 3.3+
- Rails 8.0+
- SQLite3

### Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   bundle install
   ```

3. Set up the database:
   ```bash
   bin/rails db:create db:migrate db:seed
   ```

4. Start the server:
   ```bash
   bin/rails server
   ```

5. Visit `http://localhost:3000` and sign in with:
   - Email: `demo@example.com`
   - Password: `password123`

### Running Tests

```bash
bin/rails test
```

## PWA Installation

When accessing the app on a mobile device or compatible browser, you'll see an option to "Add to Home Screen" or "Install". This allows you to use the app like a native mobile application with offline capabilities.

## Features in Detail

### Timer Management
- Create timers with a name and target date
- View all timers in a clean, card-based layout
- Edit or delete existing timers
- Automatic sorting by due date

### Countdown Display
- Shows years, months, and days remaining
- Handles expired timers appropriately
- Real-time countdown updates

### PWA Capabilities
- Offline functionality with service worker caching
- Installable on mobile devices
- Syncs with server when online
- Optimized for mobile usage

## Technology Stack

- **Backend**: Ruby on Rails 8.0
- **Frontend**: Stimulus.js, Tailwind CSS
- **Authentication**: Custom session-based auth
- **Database**: SQLite3
- **PWA**: Service Worker, Web App Manifest
