from django.urls import path,include

from .views import *

urlpatterns = [
    path('home/',home,name='home'),
    path('main/',main,name='main'),
    path('app1/',include('app1.urls'), name='app1')
]