from django.shortcuts import render

# Create your views here.

def app2(req):
    return render(req,'app2.html')

def page2(req):
    return render(req,'app2_page2.html')
