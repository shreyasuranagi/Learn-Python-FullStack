from django.urls import path
from .views import *

urlpatterns = [
    path('',app2_view2,name='app2_view2')
]