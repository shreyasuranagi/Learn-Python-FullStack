from django.shortcuts import render

# Create your views here.
def app2(req,inp):
    if inp.lower()=='page1':
        return render(req,'app2_page1.html')

    if inp.lower()=='page2':
        return render(req,'app2_page2.html')

    else:
        return render(req,'app2_page1.html')