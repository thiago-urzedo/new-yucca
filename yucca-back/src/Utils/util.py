from flask import Request

class Util:
    @staticmethod
    def get_visitor_ip(request: Request) -> str:
        if request.environ.get('HTTP_X_FORWARDED_FOR') is None:
            return request.environ['REMOTE_ADDR']
        else:
            return request.environ['HTTP_X_FORWARDED_FOR']