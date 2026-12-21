from django.shortcuts import render

# Create your views here.
def home(req):
    d='this is the second context from views'
    l=[10,20,30,40,50]

    '''
    d={
        'd1':{'k1':'v1', 'k2':'v2', 'k3':'v3' },
        'd2':{'k1':'v1', 'k2':'v2', 'k3':'v3' },
        'd3':{'k1':'v1', 'k2':'v2', 'k3':'v3' },
    }
    '''
    l=[
            {'k1':'v1', 'k2':'v2', 'k3':'v3' },
            {'k1':'v1', 'k2':'v2', 'k3':'v3' },
            {'k1':'v1', 'k2':'v2', 'k3':'v3' },
        ]

    #return render(req,'home.html',{'data':'this is the context data from VIEWS','data2':d, 'data3':l} )
    return render(req,'home.html',{'dict':l})