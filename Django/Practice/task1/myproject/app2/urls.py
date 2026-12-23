from django.urls import path
from .views import *

urlpatterns = [
    path('<str:inp>',app2,name='app2'),
]