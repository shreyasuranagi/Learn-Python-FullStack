# [Project Name]

## Overview
[1–3 sentences explaining what this project is, who it's for, and what it currently does.]

## Tech Stack
- **Language / Framework:** Python [e.g., 3.13], Django [e.g., 6.1.4]
- **Database:** SQLite *(default for local development)*
- **Frontend:** HTML, CSS *(add JS/framework if used)*

## Project Structure
```text
myproject/
├── manage.py
├── myproject/         # Project settings & root URLs
├── [app_name]/        # Main app (views, urls, templates, etc.)
├── docs/              # Build log & technical notes
└── README.md
```

## Setup & Run Locally
Create and activate a virtual environment:

**Bash**
```
python -m venv venv
# Windows:
venv\Scripts\activate
```

#### Install dependencies:

**Bash**
```
pip install django
```

Run migrations and start the server:

**Bash**
```
#(only if models exist) python manage.py migrate
python manage.py runserver
```
Open http://127.0.0.1:8000/ in your browser.

## Current Status & Notes
**Status**: [e.g., Early prototype — static/session data, models not added yet]

### Development log & bug fixes: See docs/dev_log.md

### Routes, flows & concepts: See docs/urls_views_flows.md