from django.shortcuts import render

# Create your views here.
def home(req):
    return render(req,'home.html')

def block1c(req):
    return render(req,'block1c.html')