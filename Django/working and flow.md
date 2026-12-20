# WRITING ORDER - basic
0. go to views.py
1. create view function in views.py
2. go to urls.py
3. add route name and view function to path
4. create templates folder in base dir
5. go to setting.py
6. add templates folder to TEMPLATES = []
7. create static folder in base dir
8. create css and images folder in base dir
9. go to setting.py
10. add static folder to STATICFILES_DIRS = []
11. create html file and add DTL tags
12. run server

# WRITING ORDER - applications


# Writing order - MIXED user and dev flow
The Mixed User + Dev Flow (Starting at the URL)
Map the user step & define the URL: Decide what the user is trying to do next (e.g., open a mobile product page) and pick a clean URL path + named route.

Register the app & wire root/app URLs: Make sure the app is in INSTALLED_APPS (settings.py), mount the app's urls.py in the root urls.py via include(), and define the route in the app's urls.py.

Define the data (Model): Create or query the model needed to back that URL (such as Mobile with a slug and get_absolute_url()).

Write the view: Fetch the object (or raise 404), build the context, and return render() (or redirect()).

Build the template & link the next user step: Render the page and use {% url %} or {{ mobile.get_absolute_url }} so the user can move to the next step in their journey.



# WRITING - questions

Data / Model first: What information is needed? (For example, a Product with a name, price, and slug—or nothing if it's just a static page.)

URL next: What address will bring a request here, and what name (or app_name:name) will code and templates use to refer to it?

View logic: What does Python fetch or validate from the request (GET vs. POST), what 404 or permission checks happen, and what context dictionary goes to the template?

Template & Links: How does the HTML render that context, and which {% url %} tags send the user to the next step in their flow?



# WORKING STEPS - flow of working

1. Client/Browser sends request (static or dynamic). The request contains the URL(with or without data)
2. URL contains domain name,...,port, route/path name
3. domain name is resolved to IP address by DNS
4. the server is located with IP address
5. request is navigated first to the load balancer
6. load balancer prevents logic from crashing and navigates to the logic based on capacity
7. server received request from load balancer
9. URL dispatcher first receives the request(containing the URL)
10. based on the route name in the URL, the URL dispatcher navigates the request to the correct view function in views.py(if present in view) with the help of path functions defined in urlpatterns list
11. the view function (present in path function of matching route name) gets invoked
12. the view function executes and sends either HttpResponse / a html page using render
13. if render() is called, ...
...
n. repsonse is sent to client


# DETAIL FILE WORKING

## urls.py
1. urls.py receives url request
urls.py contains many path functions(route name, view function, pattern name)
2. it matches the the url to the route name
3. if matched, the corresponding view function is called
4. we use path() function to call the view function 

---

# Django URL Routing Decision Guide normal+apps
**Step 1: Is this a brand-new or standalone app?**
Yes → Mount it once in your main project urls.py *(path('app_name/', include('app_name.urls')))*.

No → Go to Step 2.

**Step 2: Is it an intentional legacy alias (keeping an old URL working temporarily)?**
Yes → You can point a second prefix to the same include() in root urls.py (like */old-blog/* and */blog/*  -> */old-blog/blog/* ), and remove it once migration is done.

No → Go to Step 3.

**Step 3: Does the URL need a shared group prefix (like /portal/billing/)?**
Yes → Put the full prefix in root urls.py (*path('portal/billing/', include('billing.urls'))*) and keep billing/urls.py relative *('', 'invoices/')* so billing stays reusable.

No → Go to Step 4.

**Step 4: Is app2 a true sub-feature that only makes sense inside app1?**
Yes → Nest include() inside app1/urls.py (*path('sub/', include('app2.urls'))*), while keeping app2/urls.py relative.

No → Keep it flat at the root level so URLs stay short and apps stay independent.

**Step 5: Does your project have more than one app with named routes?**
Yes → Set app_name = 'your_app' in each app's urls.py and use *{% url 'your_app:route_name' %}* / reverse('your_app:route_name') to prevent name collisions.

No → Single-app projects rarely hit name clashes, though adding app_name early is still a good habit.

---

---
# Flowchart: Choosing Between Fixed Paths, Dynamic Parameters, and Apps
Step 1: Does mens / womens represent distinct features, models, or sub-sections of a bigger module?
Yes → Consider a Django app (e.g., fashion mounted at fashion/), with inner routes for sub-pages. Go to Step 4.

No (it's mainly categories, filters, or variations of a similar view) → Go to Step 2.

Step 2: Is the set of values small, fixed, and likely to have very different views or behavior?
Yes → Use explicit path() entries (such as fashion/mens/ and fashion/womens/), giving each its own view or fixed kwargs so you don't need a messy if/else chain.

No (many possible values, or one shared view handles them) → Go to Step 3.

Step 3: Do you need to capture one value or two values from the URL?
One value after a fixed prefix → Use path('fashion/<str:subcat>/', view_fn) and accept subcat in the view. Validate allowed values if needed so random strings don't sneak through unnoticed.

Two dynamic segments → Use path('<str:cat>/<str:subcat>/', view_fn) and accept both cat and subcat in the view. Keep it above broader catch-all patterns so it doesn't accidentally match unrelated paths.

Step 4: Will this app be reused, grouped under another prefix, or share route names with other apps?
Yes → Keep routes inside the app relative to '', set app_name, and mount the app cleanly via include() in urls.py.

No → A simple app urls.py with include() at the project level is plenty.
---

# Flowchart: Django URL Routing Decision Guide in Apps
**Step 1: Is this a brand-new or standalone app?**
Yes → Mount it once in your main project urls.py *(path('app_name/', include('app_name.urls')))*.

No → Go to Step 2.

**Step 2: Is it an intentional legacy alias (keeping an old URL working temporarily)?**
Yes → You can point a second prefix to the same include() in root urls.py (like */old-blog/* and */blog/*  -> */old-blog/blog/* ), and remove it once migration is done.

No → Go to Step 3.

**Step 3: Does the URL need a shared group prefix (like /portal/billing/)?**
Yes → Put the full prefix in root urls.py (*path('portal/billing/', include('billing.urls'))*) and keep billing/urls.py relative *('', 'invoices/')* so billing stays reusable.

No → Go to Step 4.

**Step 4: Is app2 a true sub-feature that only makes sense inside app1?**
Yes → Nest include() inside app1/urls.py (*path('sub/', include('app2.urls'))*), while keeping app2/urls.py relative.

No → Keep it flat at the root level so URLs stay short and apps stay independent.

**Step 5: Does your project have more than one app with named routes?**
Yes → Set app_name = 'your_app' in each app's urls.py and use *{% url 'your_app:route_name' %}* / reverse('your_app:route_name') to prevent name collisions.

No → Single-app projects rarely hit name clashes, though adding app_name early is still a good habit.

---

**When Does an App Make Sense vs. Just a URL Pattern?**
Use a URL pattern / dynamic parameter when mens and womens are just categories or filters showing the same kind of page or data (like a product list or category view). Making a separate Django app for every category (mens app, womens app, kids app) is overkill.

Use a Django app when fashion has its own distinct features, models, forms, or sub-pages (like fashion/mens/, fashion/womens/sale/, fashion/size-guide/) that belong together as one feature module.

---
# FLOWCHART to decide app/url

[Flowchart link](https://viewer.diagrams.net/?tags=%7B%7D&lightbox=1&viewer-ui=modern&highlight=0000ff&edit=_blank&layers=1&nav=1&title=Decision%20flowchart%20Django&dark=auto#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)


[backup link](https://viewer.diagrams.net/?tags=%7B%7D&lightbox=1&viewer-ui=modern&highlight=0000ff&edit=_blank&layers=1&nav=1&title=Decision%20flowchart%20Django&dark=auto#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)


---

# Table

| Approach | Example `path()` | View Parameters Received | Number of `path()` Lines | `if`/`else` in View? |
| :--- | :--- | :--- | :--- | :--- |
| **Fixed paths per option** | `path('fashion/mens/', mens_view)` and `path('fashion/womens/', womens_view)` | None needed (or fixed `kwargs`) | One per fixed category | Minimal or none (separate views or fixed `kwargs`) |
| **Single dynamic segment** | `path('fashion/<str:inp>/', fashion_view)` | `request, inp` (`'fashion/'` is not passed as a captured arg) | Just 1 line for all inputs | Often needed if `inp` has a few known modes or validation |
| **Two dynamic segments** | `path('<str:cat>/<str:subcat>/', catalog_view)` | `request, cat, subcat` | Just 1 line for all pairs | Often needed to validate `cat`/`subcat` or branch logic |
| **Django apps** | `path('fashion/', include('fashion.urls'))` | Whatever inner routes capture (`request` or `request, subcat`) | 1 root `include()` plus routes inside app | Split across views/apps rather than one big `if`/`else` |