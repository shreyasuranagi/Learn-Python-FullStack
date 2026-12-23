from django.urls import path
from .views import *

urlpatterns = [
    path('',app1,name='app1'),
    path('app1/<str:inp>',app1,name='app1p'),
]