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


# DETAIL WORKING

## urls.py
1. urls.py receives url request
urls.py contains many path functions(route name, view function, pattern name)
2. it matches the the url to the route name
3. if matched, the corresponding view function is called
4. we use path() function to call the view function 



# Standard Practices 

Use path() with typed converters(UNLESS we need regex)Put more specific patterns above broader/dynamic ones.


Name every URL and reverse it: Always pass name=... to path(), then generate links with {% url %} in templates, rather than hardcodign URL strings

avoid naming custom views login or logout

