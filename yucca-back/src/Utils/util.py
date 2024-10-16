from email.mime import base
import re
from flask import Request
from urllib.parse import unquote
from collections import Counter
import requests
from bs4 import BeautifulSoup

class Util:

    @staticmethod
    def getDefaultHeaders():
        return {
            'user-agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.102 Safari/537.36 Edge/18.19582"
        }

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
    
    @staticmethod
    def stripUrl(url):
        pattern = re.compile(r"https?://(www\.)?")
        pattern2 = re.compile(r"\.com(\.br)?")
        pattern3 = re.compile(r'[.\/-]')
        stripped = pattern.sub('', url).strip().strip('/')
        stripped = pattern2.sub('', stripped).strip()
        return pattern3.sub(' ', stripped)
    
    @staticmethod
    def getStopwords():
        with open("stopwords_my.txt", encoding='utf-8') as stop_fil:
            stopwords = set( stop_fil.read().lower().split("\n") )
        return list(stopwords)
    
    @staticmethod
    def getPageContent(url):
        try:
            if Util.isSocialMedia(url):
                return None
                
            response = requests.get(url, headers=Util.getDefaultHeaders(), timeout=5)
            if response.status_code != 200: return None

            html_content = response.text
            soup = BeautifulSoup(html_content, 'html.parser')

            # Encontrar e remover o header
            header_element = soup.find('header')
            if header_element:
                header_element.decompose()

            # Encontrar e remover o footer
            footer_element = soup.find('footer')
            if footer_element:
                footer_element.decompose()
            
            text = soup.get_text()
            text = "".join([s for s in text.strip().splitlines(True) if s.strip()])

            return [html_content, text]
        except Exception as e:
            print(e)
            return None
    
    @staticmethod
    def getDDGParams(html: str):
        try:
            s_pattern = re.compile(r"name=\"s\"\s*value=\"([^\"]*)\"")
            nextParams_parrent = re.compile(r"name=\"nextParams\"\s*value=\"([^\"]*)\"")
            v_pattern = re.compile(r"name=\"v\"\s*value=\"([^\"]*)\"")
            o_pattern = re.compile(r"name=\"o\"\s*value=\"([^\"]*)\"")
            dc_pattern = re.compile(r"name=\"dc\"\s*value=\"([^\"]*)\"")
            api_pattern = re.compile(r"name=\"api\"\s*value=\"([^\"]*)\"")
            vqd_pattern = re.compile(r"name=\"vqd\"\s*value=\"([^\"]*)\"")
            
            s = re.findall(s_pattern, html)
            nextParams = re.findall(nextParams_parrent, html)
            v = re.findall(v_pattern, html)
            o = re.findall(o_pattern, html)
            dc = re.findall(dc_pattern, html)
            api = re.findall(api_pattern, html)
            vqd = re.findall(vqd_pattern, html)

            return {
                's': s[len(s)-1],
                'nextParams': nextParams[len(nextParams)-1],
                'v': v[len(v)-1],
                'o': o[len(o)-1],
                'dc': dc[len(dc)-1],
                'api': api[len(api)-1],
                'vqd': vqd[len(vqd)-1],
            }
        except Exception as e:
            print(e)
            return None


    @staticmethod
    def isSamePage(url: str, parentUrl: str) -> bool:
        cleanUrl = re.sub('[^A-Za-z0-9]+', '', url)
        cleanParentUrl = re.sub('[^A-Za-z0-9]+', '', parentUrl)
        return cleanUrl in cleanParentUrl
    
    @staticmethod
    def getBaseUrl(url: str) -> str:
        pattern = re.compile(r"^.+?[^\/:](?=[?\/]|$)")
        baseUrl = re.findall(pattern, url)
        if len(baseUrl) > 0:
            return baseUrl[0]
        return ''

    @staticmethod
    def isSocialMedia(url: str) -> bool:
        socialMedias = [
            'https://twitter.com',
            'https://x.com',
            'https://telegram.me',
            'https://wa.me/',
            'https://www.linkedin',
            'https://www.facebook',
            'https://pt.petitchef',
            'https://dicionarioinformal',
        ]
        
        for sm in socialMedias:
            if url.startswith(sm):
                return True
        return False