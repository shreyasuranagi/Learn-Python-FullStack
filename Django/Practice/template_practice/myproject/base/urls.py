from django.urls import path

from .views import *

urlpatterns=[
    path('',home,name='home'),
    path('block1c/',block1c,name='block1c'),
]