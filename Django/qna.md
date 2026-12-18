**what is urls.py?**

it is the URl dispatcher component in MVT architecture.

the file is present in the root directory

urls.py receives the request from the client and navigates it to the corresponding view function based on the url route name with the help of path() function.

(navigates to the application level URL file - ?)
**how to send the request to the django?**

the client send a request to the django server using the URL .

we can send static request(without data)

we can send dynamic request(with data)

<sub>Internally, the browser sends the requested URL as a HTTP request</sub>


**how is the request received and processed in django?**

the URL dispatched component is reponsible to receive the request in Django.

urls.py receives the request from the client and navigates it to the corresponding view function based on the url route name with the help of path() function.

the path() function that mathches the URL's route name calls the corresponding view function specified as 2nd argment in the path function.

**how to send the response back to the browser? - 2 ways**

httpresponse - sends a single line response, can be used for testing

```
from django.http import HttpResponse
def r1(request):
    return HttpResponse('response')
```

render() - sends an entire html page as response

```
from django.shortcuts import render
def r1(request):
    return render(request,'r1.html')
```

why we use path function?

path() function is used to call the view function.

it is called inside urls.py file, inside urlpatterns list.

it takes 3 arguments: path(route_name, view_function_name, kwargs(optional dictionary), name(optional identifier))


it receives the request if the route name of the request URL matched the route name of the path()(1st argument) and then view function(2nd argument is called) along with kwargs(3rd argument) and stores the relative path of the route_name inside an identifier(4th argument)


what are the 3 arguments of path() function?

1. route_name 

2. view function name

~~3. kwargs(optional dictionary, default=None)  - passed to the view function as additional arguments~~

4. name(optional, default=None) - just to specify an alternative name given to the actual path /relative path so it can be easily mentioned anywere? and gets resolved dynamically at run time so Django create the actual path dynamically at run time
<sub>
BASICALLY a pattern name for the relative path created dynamically by DJango? 

OR

a name given to the path(route_name) to refer to it inside of {%ur 'pattern' %}
</sub>

 instead of writing the hardcoded fixed path like: 
 ```<a href='https://../about/'></a>```

 we can make it dynamic - at run time it will find out what path to call:
 ```<a href='{% url 'about' %}'></a>```


**what is route name?**

route name is the string after the / after domain name

route name  is the first argumetn in path() function

the url dispatcher matches the route name in the url to the route name in the path() function

if there is a match, the request is navigated to the corresponding view function


**what is views.py?**

file that represents the views component in MVT 

it receives request from urls.py , contains view functions that perform business logic, (communicates with all components)


**what is view function?**

it is a function defined inside views.py containing business logic and it receives the client request. 

It is called from the url using path function

it returns  a response to the client.

**code to call view function?**

```
from django.urls import path
from .views import r1

..
path('r1/',r1)

```

**how view function receives request?**

view function receives the request throught the request parameter (passed when the path() function is called)

**what is request parameter?**

request parameter is the parameter or the name given to the request passed to the view function

**how to send httprespone?**

```
from django.http import HttpResponse

def r1(req):
    return HttpResponse('hi')
```

**where is html file stored?**

inside templates folder in the base directory


**how to configure templates folder?**
```
line 57:
TEMPLATES = [
    {
        ...
        'DIRS':[BASE_DIR/'templates'],
        ...
    }
]
```


**how to store static files?**

```
base_dir/
    static/
        css/
            index.css
        images/
            img.jpg
```

**how to configure static files?**

at the end of the setting.py-

```
STATICFILES_DIRS    = [
    BASE_DIR/'static'
]
```

**what is render?**

render() function is used send the entire HTML page as response back to the browser.

It takes 3 arguments

**what are the 3 arguments of render?**

render(request, html_file_name, ?)

request - is the parameter or variable name containing the request

html_file_name - the html file to be sent as response to the client

?-

**how to import render?**

```
from django.shortcuts import render
```

**what is relative path?**

the path or part of the URL relative to the root uRL /


**what is pattern name?**

the 3rd argument in path() function with name='pattern_name' used to refer to the corresponding route_name when calling the url dynamically using {% url %}

**what is <> pattern converter?**

It is used inside path() function to covert the string URL route to a Python data type

**what are dtl tags?**

DTL tags are special tags of the Django Template Language


**expain the diff dtl tags?**

load DTL - to load the static content file - ```{% load static %}```

link DTL - to link the CSS file with the HTML file -  ```<link rel="stylesheet" href="{% static 'css/index.css' %}">```

image DTL - to get the image in the HTML file - ```<img src="{% static 'images/img.jpeg' %}" alt='title'>```

**when is route name used?(2 scenarios)**

a. route name is used inside URL when request is sent inside URL

b. route name is used isnide path function, to call view function based on matching URL

**how to run server?**

```
python manage.py runserver
```

**how to kill server?**

Ctrl+C (once or twice)