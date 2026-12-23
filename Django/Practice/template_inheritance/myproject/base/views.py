from django.shortcuts import render

# Create your views here.
def home(req):
    return render(req,'home.html')

def electronics(req,subcat):
    if subcat.lower()=='laptops':
        return render(req,'laptops.html')
    elif subcat.lower()=='homeapps':
        return render(req,'homeapps.html')
    else:
        return render(req,'electronics.html')