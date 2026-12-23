from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request,'home.html')

def t1(req):
    return render(req,'t1.html')

def t2(req):
    return render(req,'t2.html')

def copy(req):
    return render(req,'copy.html')