# MVT architecture

1.**URL Dispatcher** -  Component takes the request, and navigates the request to the views with the help of path() function.

*Implementation*: urls.py
It contains path() functions.
path() function holds 3 arguments:
a. route name

b. view function name

c. pattern name/ relative path
```
from django.urls import path
from .views import r1,r2

urlpatterns=[
    path('route1/',r1,name='route1')
]
```

2. **View** - 
It contains the business logic. 

It send the response back to the client.

It s responsible to communicate with all the other components in MVT

*Implementation*:
define  a function that takes a request -> with def fname(request) :

HttpResponse - sends  a single line response

render() - sends an entire HTML page as response back to the browser

```
from django.http import HttpResponse
from django.shortcuts import render
def r1(request):
    return HttpResponse('res1')
    OR
    return render(request,'res1.html')
```

3. **Model** - 
It is used to interact with the DB

as View cannot directly interact with the DB.

4. **Templates**-
It is used to store the HTML,CSS,JS files.

*Implementation*:
'templates/' folder is created in the base directory of the Django project.

It stores only the html files.

It stores HTMl files containing DTL(Django Template Language) tags.

We need to configure the templates folder in settings.py at line number 57:

base directory:-
```
templates/
    res1.html
```
setting.py:-
```
TEMPLATES=[
    {
        'DIRS':[BASE_DIR/'templates']
    }
]
```

5. **Database** - It is used to store the data

6. static folder -
It is used to store the static content like CSS files, images, etc.

*Implementation* -  create a static folder inside BASE directory- name : static/

create css/ and images/ folders inside static/

```
static/
    css/
        index.css
    images/
        img.jpg
```

Configure the static folder inside of setting.py at the end of the file:-

```
    STATICFILES_DIRS=[
        BASE_DIR/'static'
    ]
```

# dynamic URL and DTL Tags


# Django Applications 

