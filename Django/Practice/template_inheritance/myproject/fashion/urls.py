from django.urls import path

from .views import *

urlpatterns = [
    path('',fashion,name='fashion'),
    path('mens/',mens,name='mens'),
    path('womens/',womens,name='womens'),
]