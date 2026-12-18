# WRITING ORDER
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


# WORKING STEPS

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

