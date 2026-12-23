from django.urls import path, include

from .views import *

urlpatterns = [
    path('',app2,name='app2'),
    path('page2/',page2,name='app2_page2')
]


