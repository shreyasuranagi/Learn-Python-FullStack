from django.urls import path

from .views import *

urlpatterns = [
    path('',home,name='home'),
    path('t1/',t1,name='t1'),
    path('t2/',t2,name='t2'),
    path('copy/',copy,name='copy'),
]