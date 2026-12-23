from django.urls import path
from .views import *

urlpatterns = [
    path('',app1,name='app1'),
    path('page1/',page1,name='app1_page1')
]