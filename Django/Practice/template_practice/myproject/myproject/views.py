from django.shortcuts import render

def main(req):
    return render(req,'main.html')
def main2(req):
    return render(req,'main2.html')
def parent(req):
    return render(req,'parent.html')
def child(req):
    return render(req,'child.html')
def includep(req):
    return render(req,'includep.html')
def includec(req):
    return render(req,'includec.html')
def fashion(req):
    return render(req,'fashion.html')