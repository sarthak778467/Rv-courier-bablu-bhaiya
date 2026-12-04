# rvTrack — Logistics & Courier Tracking System

A full-stack web application for managing courier/logistics operations including shipment booking, manifest management, delivery tracking, and reporting.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Database Setup](#database-setup)
- [Backend Setup (Node.js)](#backend-setup-nodejs)
- [Frontend Setup (Angular)](#frontend-setup-angular)
- [Running the Application](#running-the-application)
- [Environment Configuration](#environment-configuration)
- [API Overview](#api-overview)
- [Screenshots](#screenshots)

---

## Features

- **Dashboard** — Summary view of operations
- **Shipment / Booking Master** — Create and manage AWB-based shipment bookings
- **Manifest Management**
  - Manifest to Forwarder
  - Manifest to Branch
  - DRS (Delivery Run Sheet)
- **Delivery Management** — Track and update delivery status with POD details
- **Client Management** — Add and manage clients
- **Vendor Management** — Add and manage vendors/forwarders
- **Branch Management** — Manage branch offices
- **Team Member Management** — Manage staff/delivery agents
- **Reports** — Pickup report, MIS report, Status report, Deliveries report
- **Public Package Tracking** — Track shipment by AWB number (no login required)
- **CSV Import** — Bulk import deliveries via CSV file
- **Profile Management** — User profile settings

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | Angular 14, Bootstrap 5, TypeScript             |
| Backend    | Node.js, Express.js, TypeScript                 |
| Database   | MySQL                                           |
| Auth       | Session-based authentication + JWT              |
| File Upload| Multer                                          |
| Charts     | ApexCharts, Chart.js                            |
| Mailer     | Nodemailer                                      |

---

## Project Structure

```
rvTrack/
├── angular/          # Angular 14 frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── authentication/   # Login, guards, interceptors
│   │   │   ├── blog/             # Public pages (home, services)
│   │   │   ├── dashboard/        # Dashboard module
│   │   │   ├── shipment/         # Shipment/booking module
│   │   │   ├── manifests/        # Manifest module (forwarder, branch, DRS)
│   │   │   ├── delivery/         # Delivery module
│   │   │   ├── client/           # Client management
│   │   │   ├── vander/           # Vendor management
│   │   │   ├── branch/           # Branch management
│   │   │   ├── team-member/      # Team/staff management
│   │   │   ├── report/           # Reports module
│   │   │   └── views/            # Layout (navbar, sidebar)
│   │   └── environments/         # Dev & production environment configs
│   └── package.json
│
├── node/             # Node.js Express backend
│   ├── config/
│   │   ├── setting.config.ts     # DB credentials, ports, upload paths
│   │   └── module.config.ts      # Route-to-table mappings, SQL queries
│   ├── include/                  # Business logic classes
│   │   ├── manifest.class.ts
│   │   ├── client-team.class.ts
│   │   ├── team-member.class.ts
│   │   ├── task.class.ts
│   │   ├── home.class.ts         # Public tracking endpoint
│   │   ├── menu.class.ts
│   │   └── user.class.ts
│   ├── routes/
│   │   └── routes.class.ts       # All Express route registrations
│   ├── uploads/                  # Uploaded files (CSV, images)
│   ├── server.ts                 # Express app entry point
│   └── package.json
│
└── database/
    └── alter.sql                 # SQL schema / migration scripts
```

---

## Prerequisites

Make sure the following are installed on your machine:

| Tool         | Version     | Download |
|--------------|-------------|----------|
| Node.js      | 16.x or 18.x | [nodejs.org](https://nodejs.org) |
| npm          | 8.x+        | Comes with Node.js |
| Angular CLI  | 14.x        | `npm install -g @angular/cli@14` |
| MySQL        | 5.7 or 8.x  | [mysql.com](https://dev.mysql.com/downloads/) |
| TypeScript   | 4.7+        | `npm install -g typescript` |
| ts-node      | —           | `npm install -g ts-node` |

---

## Database Setup

1. Open **MySQL** and create the database:

```sql
CREATE DATABASE rvtracks;
```

2. Select the database and run the migration script:

```sql
USE rvtracks;
SOURCE /path/to/rvTrack/database/alter.sql;
```

> **Note:** The `alter.sql` file contains table definitions for `manifests`, `manifest_to_forward`, `manifest_to_branch`, `drs_manifest`, `drs_tracking_numbers`, and related tables. You may need to create the base tables (`shipment2`, `delivery`, `client`, `vander`, `branch`, `users`, `session`, `task`) manually if a full schema file is not yet included.

3. Default database connection settings (can be changed in `node/config/setting.config.ts`):

| Setting  | Default Value |
|----------|---------------|
| Host     | `localhost`   |
| Port     | `3306`        |
| Database | `rvtracks`    |
| User     | `root`        |
| Password | *(empty)*     |

---

## Backend Setup (Node.js)

1. Navigate to the `node` folder:

```bash
cd node
```

2. Install dependencies:

```bash
npm install
```

3. Configure database credentials and upload paths in `node/config/setting.config.ts`:

```typescript
export const DataBaseConfig = {
  host: 'localhost',
  user: 'root',
  password: '',          // <-- set your MySQL password
  database: 'rvtracks',
  port: 3306
};
```

4. (Optional) Configure the upload directory path in the same file:

```typescript
UploadDirectory: 'C:/Users/YourName/Desktop/rvTrack/node/uploads/'
```

5. Start the backend server:

```bash
# Development (using ts-node)
npm run start

# OR compile and run
npm run build
node ./dist/server.js
```

The API server will start on **`http://localhost:4220`** by default.

---

## Frontend Setup (Angular)

1. Navigate to the `angular` folder:

```bash
cd angular
```

2. Install dependencies:

```bash
npm install
```

3. Check / update the API URL in `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  appurl: 'http://localhost:4200/',
  SERVER: 'http://localhost:4220/',   // Must match Node server port
  // ...
};
```

4. Start the Angular development server:

```bash
ng serve
```

The frontend will be available at **`http://localhost:4200`**.

---

## Running the Application

You need **both** the backend and frontend running simultaneously.

**Terminal 1 — Start Backend:**
```bash
cd node
npm run start
```

**Terminal 2 — Start Frontend:**
```bash
cd angular
ng serve
```

Then open your browser and go to: **`http://localhost:4200`**

---

## Environment Configuration

### Development
| Setting        | Value                        |
|----------------|------------------------------|
| Frontend URL   | `http://localhost:4200`      |
| Backend API    | `http://localhost:4220`      |
| Database       | `rvtracks` on `localhost`    |

### Production
Update `angular/src/environments/environment.prod.ts` with your production server IP/domain:

```typescript
export const environment = {
  production: true,
  SERVER: 'http://your-server-ip/api/',
  // ...
};
```

Build for production:
```bash
cd angular
ng build --configuration production
```
Deploy the contents of `angular/dist/` to your web server (Apache/Nginx).

---

## API Overview

All API routes are protected by session middleware except the following public endpoints:

| Method | Endpoint             | Description                        |
|--------|----------------------|------------------------------------|
| POST   | `/loginuser`         | User login                         |
| GET    | `/logout`            | User logout                        |
| POST   | `/track`             | Public shipment tracking by AWB no |
| GET    | `/getShipment`       | Get shipment details               |

Key protected API categories:

| Category       | Base Route        |
|----------------|-------------------|
| Shipments      | `/shipment`       |
| Manifests      | `/manifest`       |
| Deliveries     | `/delivery`       |
| Clients        | `/client`         |
| Vendors        | `/vander`         |
| Branches       | `/branch`         |
| Team Members   | `/team`           |
| Reports        | `/report`         |
| Dashboard      | `/dashboard`      |
| User Profile   | `/userprofile`    |
| Menu           | `/menu`           |

---

## Common Issues & Fixes

**1. CORS error when Angular calls Node API**
- Make sure Node server is running on port `4220`
- Check `environment.ts` has correct `SERVER` URL

**2. Database connection refused**
- Confirm MySQL is running
- Check `setting.config.ts` credentials
- Ensure `rvtracks` database exists

**3. `ng serve` fails**
- Run `npm install` inside the `angular/` folder
- Make sure Angular CLI 14 is installed: `npm install -g @angular/cli@14`

**4. File uploads not working**
- Verify `UploadDirectory` path in `setting.config.ts` exists and is writable

---

## License

This project is proprietary. All rights reserved.

---

## Author

Developed by the **rvTrack Team**.
