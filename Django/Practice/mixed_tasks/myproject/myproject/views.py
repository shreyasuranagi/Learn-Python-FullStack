from django.http import HttpResponse
from django.urls import reverse
from django.shortcuts import render

def v1(req):
    return HttpResponse("response1", content_type="text/plain; charset=utf-8")


def v2(req):
    #url = reverse("v1")
    #return HttpResponse('''<h1>R2</h1><a href="{% url 'v1' %}">link</a>''')
    # wrong it searches for this - v2/{% url 'v1' %} in the path

    url=reverse("v1")

    return HttpResponse(f'''<h1>R2</h1>
    <a href="{url}">link</a>''') #fstring

def home(req):
    return render(req,'home.html')

def profile(req):
    ai='AI Skills'
    return render(req,'profile.html', {'name':'Shreya S Suranagi','Role':'Developer','num':[1,2,3],'skills':{'tech':['Python','SQL','WebTech'],
                            'Soft_Skills':['Attention to detail','Listening and Communication']}})
    #return render(req,'profile.html', {'name':'Shreya S Suranagi','Role':'Developer','skills':{'tech':['Python','SQL','WebTech'],'Soft Skills':['Attention to detail','Listening and Communication'],'AI skills':['GenAI','ML']}})

def articles(req,topic):

    return render(req,'articles.html',
               {  "data": {
                      'input':topic
                  },
                  
        "topic": {
            "sports": {
                "news1": {
                    "title": "Gold for India in Olympics",
                    "summary": "21 Gold medals this year",
                },
                "news2": {
                    "title": "Cricket Champions",
                    "summary": "RCB wins 2nd time",
                },
            },
            "tech": {
                "news1": {
                    "title": "ai boom",
                    "summary": "ai increasing companies",
                },
                "news2": {
                    "title": "new iphone released",
                    "summary": "here are the features",
                },
            },
        }
    }
               
    )


#better way

def articles2(req,topic2):

    # d={
    #     "sports":[
    #         {
    #             'title':'Gold for India',
    #             'summary':'21 Gold medals'
    #         },
    #         {
    #             'title':'Cricket champions',
    #             'summary':'RCB wins again'
    #         }
    #     ],
    # }

    
    d= {      
            "sports": 
            [
                {
                    "title": "Gold for India in Olympics",
                    "summary": "21 Gold medals this year",
                },
                    {
                    "title": "Cricket Champions",
                    "summary": "RCB wins 2nd time",
                },
            ],
            "tech": 
            [
                {
                    "title": "ai boom",
                    "summary": "ai increasing companies",
                },
                    {
                    "title": "new iphone released",
                    "summary": "here are the features",
                },
            ] 
        }
        


    if topic2.lower()=='tech':
        return render(req,'articles2.html',{'news':d['tech']})
    elif topic2.lower()=='sports':
        return render(req,'articles2.html',{'news':d['sports']})
    else:
        return render(req,'home.html')


def banner(req):
    return render(req,'banner.html',{'status':'None','announcement':"Today's offers are out"})