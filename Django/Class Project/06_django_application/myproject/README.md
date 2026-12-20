# [Project Name]

## Overview
to learn apps and how to connect apps with include() and dynamic urls with apps

## Tech Stack
- **Language / Framework:** Python [e.g., 3.13], Django [e.g., 6.1.4]
- **Database:**
- **Frontend:** HTML 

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
**Status**: app2 and app3 is pending

### Development log & bug fixes: See docs/dev_log.md

### Routes, flows & concepts: See docs/urls_views_flows.md