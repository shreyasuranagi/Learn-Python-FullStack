from django.shortcuts import render

# Create your views here.
def app1(req,inp='none'):
    if inp.lower()=='page1':
        return render(req,'app1_page1.html')

    elif inp.lower()=='page2':
        return render(req,'app1_page2.html')

    else:
        return render(req,'app1_page1.html')