# Movies Web Application

A Django web application for browsing movies, filtering by genre, viewing top-rated picks, and inspecting individual movie details.

## Data Model (In-Memory Structure)

Movie records are stored as a list of dictionaries (`movie_data`), containing fields such as:

* `id` (`int`): Unique movie identifier
* `name` (`str`): Movie title
* `image` (`str`): Path under static files (e.g., `images/jailer2.jpeg`)
* `genre` (`str`): Category such as `Action`, `Drama`, or `Sci-Fi`
* `language` (`str`): Movie language (e.g., `Tamil`)
* `ratings` (`float`): Rating score (e.g., `8.8`)
* `release` (`int`): Release year (e.g., `2026`)
* `top` (`bool`): Whether the movie is featured on the home page

## Features & Views

1. **Home Page (`/` - Default View):**
   * Filters `movie_data` in Python (e.g., via list comprehension `[m for m in movie_data if m["top"]]`) to show top movies.
   * Renders `home.html` with a consistent navbar.
2. **Movie Cards (Default List / Grid View):**
   * Displays movie **name**, **image**, and **rating**.
   * Includes a **View Details** link pointing to the movie detail route (`<int:id>`).
3. **All Movies View:**
   * Passes the full `movie_data` list and loops through all movies in the template.
4. **Genre View (`genre/<str:genre>/`):**
   * Uses a single view function and a shared template, filtering movies by `genre` in Python and passing the filtered list in template context.
5. **Movie Detail View (`<int:id>`):**
   * Looks up the movie dictionary matching `id` in Python (`movie["id"] == id`) and renders `viewdetail.html` with full movie details.
6. **Shared Navigation Bar:**
   * All pages share the same navbar styling across views.

## Project & Template Approach

### Base Layout
1. Create `main.html` in the base template directory with the core HTML skeleton and a `{% block b1 %}` content block.
2. Create `nav.html` containing only the navigation bar markup.
3. Include `nav.html` inside `main.html`.
4. Add navbar CSS styling (in `nav.html` or linked static CSS) and complete base template/static configurations.

### Movie App
1. Register and configure the `movies` app in project settings.
2. Define `movie_data` as a list of dictionaries.
3. Create `home.html` extending `main.html` and using `{% block b1 %}` for top movies.
4. Reuse list templates where layout matches, varying the filtered context data in Python views.
5. Add `{% load static %}` at the top of every template file that uses `{% static ... %}` (since template tag libraries are per-file, not inherited via `{% extends %}`).

## Architecture Notes

* **Python filtering vs. template `{% if %}`:** Filter collections (top movies, genres, ID lookup) in Python views; use template `{% if %}` for display badges or minor field conditions.
* **Single dynamic genre route vs. separate genre pages:** Use `<str:genre>/` with one view and one template when layouts match; split into separate views/templates only when a genre requires a distinct layout or custom logic.
* **Detail lookup pattern:** Match `movie["id"] == id` in Python to retrieve the single dictionary and pass it in context, rather than relying on `id - 1` list indexing or filtering inside a template loop.
* **Why {% load static %} Is Needed in a Child Template**
In Django templates, {% load static %} is scoped to a single template file—it is NOT inherited through {% extends %}.
* **Use SEPARATE views or templates per genre only when:**
The page structure or behavior genuinely differs—for example, /genre/sci-fi/ has a franchise timeline or VFX breakdown block that /genre/drama/ does not have.
A specific genre needs custom logic or special rules that would make a single view messy with if/else branches.
* **Use ONE route - + ONE view + ONE template-**
-layout ad fields are same
- scalability - no udplicate html files or views
- URLs are consistent

* **Why passing genre as 2nd daa in context Works Better Than Reading From movies**
Works even when movies is empty: If someone visits /genre/sci-fi/ and there are zero matching movies yet, {{ genre }} still displays "Sci-Fi movies" cleanly.

Preserves the exact URL/route input: Whatever string came into the view (action, Sci-Fi, etc.) is explicitly available for headings, active navbar links, or breadcrumbs.
```
<p>No movies found for {{ genre }}.</p>
<h1>{{ genre|default:"All" }} movies</h1>
```

Keeps allmovies.html reusable: For the "All Movies" view, you can pass 'genre': 'All' (or omit 'genre' and default the heading in the template) while using the same allmovies.html template.

* **if condition -Filtering in Python vs. Django Template ({% if %} / DTL)**

Filter in Python (views / list comprehensions) in almost every case is better.

Cleaner separation of concerns: Python handles data selection and filtering; HTML handles presentation and layout.

Easier to maintain and debug: Changing how a genre or "top movie" is filtered happens in one place in Python, rather than being duplicated across templates.

Avoids empty-layout quirks: If you loop over all movies in a template and hide items with {% if movie.genre == "Action" %}, grid spacing or headings can still be affected or you end up looping over irrelevant items unnecessarily.

**When template {% if %} is still useful**: Use {% if %} in HTML for small display-only toggles on an item you already selected—such as showing a "Top Pick" badge when movie.top is True, or displaying an optional note when a field is present.



| **Approach** | **How It Works** | **Best When** | **Watch-Outs** |
| --- | --- | --- | --- |
| **1\. Direct index (**`**movie_data[id-1]**`**)** | Assumes item with `id` sits at index `id - 1` and passes a single dict `m` (`{{ m.language }}`). | Quick prototype *only* if IDs are strictly `1, 2, 3...` in exact list order. | Fragile—breaks on unsorted lists, gaps in IDs, or missing IDs. |
| **2\. Filtered list +** `**[0]**` **(**`**m = [i for i in movie_data if i['id'] == id]**`**)** | Filters matching dicts into `m`, passes `{'movie': m}`, accesses `{{ movie.0.language }}`. | You want to safely handle zero or multiple matches without index errors on `id`. | `movie.0` is silent/empty if not found; slightly awkward template syntax. |
| **3\. Filtered list + loop in HTML** | Passes list `m` and loops `{% for i in m %}` in the template. | Almost never for single-item detail pages. | Extra template logic and block/for-loop clutter for what should already be filtered in the view. |
| **4\. Find single dict in view (**`**for i in movie_data: if i['id'] == id: m = i**`**)** | Finds the exact matching `dict` in Python and passes `{'movie': m}` (`{{ movie.language }}`). | **Best general pattern for list-of-dicts detail views.** | Handle the "not found" case (`m = None` or `404`) so `movie` isn't undefined if a bad ID is requested. |

For in-memory Python lists, Approach 4 (finding the single matching dict in the view and passing it as movie) is the cleanest and safest because templates stay simple ({{ movie.language }}) and IDs don't have to match list positions. In a real Django app using a database (Model), you would replace that loop with get_object_or_404(Movie, id=id).

**Why {{ genre }} in Context Is Better**
Works when movies is empty: {{ movies.0.genre }} fails silently (renders nothing) when movies has no matches, leaving a broken heading like  movies. {{ genre }} still displays the requested genre alongside your No movies found message.


---

# 3. Decision Flowchart for Building This App

Here is the decision flow for the architecture you used:

1. Start at Layout Shell (main.html + nav.html):
Does every page share navigation and base HTML structure?
Yes: Put shared structure in main.html, navbar in nav.html, include nav.html, and define {% block b1 %} for page-specific content.

2. Choose Default Landing View (/):
Should the home page show everything or curated highlights?
Curated highlights: Filter movie_data with a list comprehension ([m for m in movie_data if m['top']]) and render home.html.

3. Choose Browsing Mode (All vs. Genre):
Are you showing the full catalog? -> Pass all items to a list template.
Are you filtering by category (action, drama, sci-fi)? -> Use <str:genre> in one view, filter by genre, and reuse the same template.

4. Does the genre page need a completely different layout? -> Split into a dedicated view/template.

Choose Detail Lookup (movie/<int:id>/):
Match i['id'] == id in the view to get the single movie dictionary, pass it in context, and render viewdetail.html ({% extends "main.html" %}).