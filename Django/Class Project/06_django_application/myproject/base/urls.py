from django.urls import path,include

from .views import *

urlpatterns = [
    path('home/',home,name='home'),
    path('',main,name='main'),
    path('app1/',include('app1.urls')),
    path('app2/',include('app2.urls')),
    path('app3/',include('app3.urls'))
    #path('app1/',include('app1.urls'), name='app1') #also possible 
    # here it could be - base/app1/
    # OR here it coule be accessed tthrough app/
]