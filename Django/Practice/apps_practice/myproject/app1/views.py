from django.shortcuts import render

# Create your views here.
def app1(req):
    return render(req,'app1.html')

def page1(req):
    return render(req,'app1_page1.html')