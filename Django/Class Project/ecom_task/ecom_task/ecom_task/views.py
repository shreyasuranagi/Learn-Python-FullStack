from django.shortcuts import render

def home(request):
    return render(request,'home.html')

def fashion(req,inp):
    inp=inp.lower()

    if inp=='mens':
        return render(req,'mens_fashion.html') 

    elif inp=='womens':
        return render(req,'womens_fashion.html')

    elif inp=='kids':
        return render(req,'kids_fashion.html')

    else:
        return render(req,'fashion.html')


def healthcare(req,inp):
    if inp.lower()=='skincare':
        return render(req,'skincare.html')

    elif inp.lower()=='medicine':
        return render(req,'medicine.html')

    elif inp.lower()=='tablets':
        return render(req,'tablets.html')

    else:
        return render(req,'healthcare.html')

