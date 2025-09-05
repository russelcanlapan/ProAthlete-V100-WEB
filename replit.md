# ProAthlete V1 Web Application

## Overview
ProAthlete is a web platform designed to provide evidence-based, sport-specific resources to coaches and athletes for injury prevention and performance enhancement. The platform focuses on reducing sports injuries and enhancing athletic performance through accessible, professional guidance.

## Project Architecture
- **Frontend**: Static HTML/CSS/JavaScript website
- **Server**: Node.js with Express serving static files
- **Content Management**: Markdown files in `/content` directory for dynamic content
- **Assets**: Images, logos, and videos stored in respective directories
- **Port**: 5000 (configured for Replit environment)

## Key Features
- Multi-sport coverage (Basketball, Soccer, etc.)
- Team information and company mission
- Features and pricing pages
- Bilingual support (English/French)
- Content management through markdown files
- Responsive design with Bootstrap integration

## Recent Changes (September 4, 2025)
- Successfully imported project from GitHub repository
- Set up Node.js Express server for static file serving
- Configured server to work with Replit's proxy environment (0.0.0.0:5000)
- Downloaded all HTML, CSS, JavaScript, and content files
- Created deployment configuration for autoscale
- Set up workflow for development server

## File Structure
```
/
├── homepage.html (main landing page)
├── index.html (redirect to homepage)
├── About.html, Basketball.html, Features.html, etc.
├── style.css (main stylesheet)
├── script.js (main JavaScript)
├── server.js (Express server)
├── package.json (Node.js dependencies)
├── content/ (markdown files for dynamic content)
├── logos/ (brand assets)
└── images/ (website images)
```

## Development Server
- Runs on port 5000 with Express
- Configured for Replit proxy environment
- Cache control headers set to prevent caching issues
- Serves static files from root directory

## Deployment
- Target: Autoscale (stateless web application)
- Command: `node server.js`
- Optimized for static content delivery