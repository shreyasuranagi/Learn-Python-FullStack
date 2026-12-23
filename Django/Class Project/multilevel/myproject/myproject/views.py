from django.shortcuts import render

def home(req):
    return render(req,'home.html')

def main(req):
    return render(req,'main.html')

def t1(req):
    return render(req,'t1.html')

def base(req):
    return render(req,'base.html')