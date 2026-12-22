from django.urls import path

from .views import *

urlpatterns = [
    path('a1/',a1,name='a1'),
    path('a2/',a2,name='a2')
]