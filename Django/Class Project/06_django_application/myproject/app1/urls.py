from django.urls import path
from .views import *

urlpatterns=[
    path('',app1_view1,name='app1_view1')

]