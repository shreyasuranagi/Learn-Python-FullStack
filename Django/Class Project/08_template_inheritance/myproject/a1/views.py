from django.shortcuts import render

# Create your views here.
def a1(req):
    return render(req,'a1.html')

def a2(req):
    return render(req,'a2.html')