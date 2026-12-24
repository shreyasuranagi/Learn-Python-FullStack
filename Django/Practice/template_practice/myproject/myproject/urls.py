"""
URL configuration for myproject project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include

from .views import *

urlpatterns = [
    path('admin/', admin.site.urls),
    path('',include('base.urls')),
    path('main/',main,name='main'),
    path('main2/',main2,name='main2'),
    path('block1/',include('base.urls')),
    path('parent/',parent,name='parent'),
    path('child/',child,name='child'),
    path('includep/',includep,name='includep'),
    path('includec/',includec,name='includec'),
    path('fashion/',fashion,name='fashion')
]
