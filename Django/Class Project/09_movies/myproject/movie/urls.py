from django.urls import path
from .views import *

urlpatterns=[
    path('',home,name='home'),
    path('movies/',allmovies,name='allmovies'),
    path('genre/<str:genre>',genre,name='genre'),
    path('id/<int:id>',viewdetail,name='viewdetail'),
    path('about/',about,name='about'),
]