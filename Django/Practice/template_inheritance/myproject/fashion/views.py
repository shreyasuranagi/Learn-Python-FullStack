from django.shortcuts import render

# Create your views here.
from .views import *

def fashion(req):
    return render(req,'fashion.html')

def mens(req):
    return render(req,'mens.html')

def womens(req):
    return render(req,'womens.html')