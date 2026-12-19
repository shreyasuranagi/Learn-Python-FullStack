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


def accessories(req,inp):
    if inp.lower()=='keychains':
        return render(req,'keychains.html')

    elif inp.lower()=='hand_bags':
        return render(req,'handbags.html')

    elif inp.lower()=='watches':
        return render(req,'watches.html')

    else:
        return render(req,'accessories.html')

def footwear(req,inp):
    if inp.lower()=='shoes':
        return render(req,'shoes.html')

    elif inp.lower()=='sandals':
        return render(req,'sandals.html')

    elif inp.lower()=='sports_shoes':
        return render(req,'sports_shoes.html')
    
    else:
        return render(req,'footwear.html')

def electronics(req,inp):
    if inp.lower()=='mobiles':
        return render(req,'mobiles.html')

    if inp.lower()=='laptops':
        return render(req,'laptops.html')

    if inp.lower()=='home_appliances':
        return render(req,'home_appliances.html')
    
    else:
        return render(req,'electronics.html')