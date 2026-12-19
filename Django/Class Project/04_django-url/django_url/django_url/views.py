from django.shortcuts import render 

def home(req):
    return render(req,'home.html')

def main(req):
    return render(req, 'main.html')

def response(req, num):
    if num==1:
        return render(req,'response1.html')
    elif num==2:
        return render(req,'response2.html')
    else:
        return render(req,'response3.html')

    
def any(req,value):
    print('Value:',value)
    return render(req,'response1.html')