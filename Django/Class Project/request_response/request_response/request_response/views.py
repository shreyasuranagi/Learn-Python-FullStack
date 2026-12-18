from django.http import HttpResponse

def r1(request):
    return HttpResponse('response 1 \n second line of text')  # not going to next line

def home(request):
    print(request)
    return HttpResponse('here comes home page')

def about(request):
    return HttpResponse('here comes about page')

def multiple(req):
    return HttpResponse('''
    multiple
    lines of
    text''') # not going to next lines

def contact(request):
    return HttpResponse('<h1>Heading: Contact</h1>') # rendered correctly