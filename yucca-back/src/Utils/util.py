import re
from flask import Request
from urllib.parse import unquote

class Util:
    @staticmethod
    def get_visitor_ip(request: Request) -> str:
        if request.environ.get('HTTP_X_FORWARDED_FOR') is None:
            return request.environ['REMOTE_ADDR']
        else:
            return request.environ['HTTP_X_FORWARDED_FOR']
        
    @staticmethod
    def parseUrl(url):
        decoded = unquote(url)
        
        find = re.findall("http[^&]+", decoded)
        if len(find) > 0:
            return find[0]
        
        return decoded