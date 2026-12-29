from django.shortcuts import render

movie_data=[
    {
        'id':1,
        'name': 'Jailer-2',
        'image': 'images/jailer2.jpeg',
        'genre': 'Action',
        'language': 'Tamil',
        'ratings':8.8,
        'release':2026,
        'top':True,
    },
    {
        'id':2,
        'name': 'Salaar',
        'image': 'images/salaar.jpeg',
        'genre': 'Action',
        'language': 'Telugu',
        'ratings':9.5,
        'release':2024,
        'top':True,
    },
    {
        'id':3,
        'name': 'KGF-3',
        'image': 'images/kgf3.jpeg',
        'genre': 'Action',
        'language': 'Kannada',
        'ratings':'yet to shoot!',
        'release': 'yet to shoot!',
        'top':False,
    },
    {
        'id':4,
        'name': 'Kantaara',
        'image': 'images/kantaara.jpeg',
        'genre': 'Drama',
        'language': 'Kannada',
        'ratings':9.5,
        'release':2022,
        'top':True,
    },
    {
        'id':5,
        'name': 'Doomsday',
        'image': 'images/doomsday.jpg',
        'genre': 'Sci-fi',
        'language': 'English',
        'ratings':7.0,
        'release':2026,
        'top':False,
    },
    {
        'id':6,
        'name': 'Spiderman-Brand new day',
        'image': 'images/spiderman.jpeg',
        'genre': 'Drama',
        'language': 'English',
        'ratings':9.5,
        'release':2026,
        'top':True,
    },
    {
        'id':7,
        'name': 'Vishwanath and Sons',
        'image': 'images/viswanath_and_sons.jpeg',
        'genre': 'Drama',
        'language': 'Kannada',
        'ratings':7.8,
        'release':2026,
        'top':True,
    },

]

# Create your views here.
def home(request):
    m=[i for i in movie_data if i['top']==True]
    print(m)
    return render(request,'home.html',{'movies':m})

def allmovies(req):
    return render(req,'allmovies.html',{'movies':movie_data})

def genre(req,genre):
    m=[i for i in movie_data if i['genre'].lower()==genre.lower()]
    
    return render(req,'genre.html',{'movies':movie_data,'genre':genre.capitalize()})

def viewdetail(req,id):
    #return render(req,'viewdetail.html',{'m':movie_data[id-1]}) # wrong- what if that given id doesnt exist - suer sees error page


    m = [ i for i in movie_data if i['id']==id]
    return render(req,'viewdetail.html',{'movie':m})

    # movie=None
    # for m in movie_data:
    #     if m['id']==id:
              #m={'movie':i}
    #return render(req,'viewdetail.html',m)

def about(req):
    return render(req,'about.html')
