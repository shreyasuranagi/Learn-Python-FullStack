# TASKS
1. [x]**Plain Text & HTML Status Views**
Create a view returning a plain `HttpResponse` and another view returning raw HTML inside `HttpResponse` with an inline link to a second view.
2. [x]**Static Asset & DTL Variable Card**
Render a `profile.html` template using `{% load static %}` to display a local image and CSS stylesheet, passing name, role, and skill list data in `context` and rendering the skills with `{% for %}`.
3. **Single Dynamic Slug Route**
Create `articles/<slug:topic>/` with a view that checks the `topic` value in `context` or `{% if %}` to show a matching title and summary, plus a `{% url %}` back link to `home`.
4. **Conditional Banner in DTL**
Pass `is_open` (boolean) and `announcement` (string or `None`) in `context` to a template; use `{% if %}` and `{% else %}` to show either an open status badge or a closed notice without touching database models.