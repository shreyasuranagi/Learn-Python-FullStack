from django.shortcuts import render


def about(req):
    return render(req,'about.html')

def main(request):
    return render(request,'main.html')

def home(req):
    return render(req,'home.html')