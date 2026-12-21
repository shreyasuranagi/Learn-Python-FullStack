from django.urls import path 
from .views import *

urlpatterns = [
    path('',app3_view3,name='app3_view3')
]