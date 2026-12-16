from django.http import HttpResponse

def r1(request):
    print(f"scheme: {request.scheme}")
    print(f"body: {request.body}")
    print(f"path: {request.path}")
    print(f"path info: {request.path_info}")
    print(f"method: {request.method}")
    print(f"encoding: {request.encoding}")
    print(f"content type: {request.content_type}")
    print(f"GET: {request.GET}")
    print(f"COOKIES: {request.COOKIES}")
    print()
    print(f"META: {request.META}")
    print()
    print(f"headers: {request.headers}")
    # print(f"current app: {request.current_app()}")
    # print(f"url conf: {request.url_conf()}")
    # print(f"port: {request.get_port()}")
    # print(f"full path: {request.get_full_path()}")
    # print(f"url conf: {request.url_conf()}")
    return HttpResponse('This is your first response to the browser')

def r2(request):
    return HttpResponse('r2 nothing here on home page')