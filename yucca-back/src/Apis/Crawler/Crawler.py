from random import randrange
from duckduckgo_search import DDGS
import yagooglesearch
import time, requests
from bs4 import BeautifulSoup
from .Frontier import Frontier
from .Frontier import Page
from .Similarity import Similarity
from ...Utils.util import Util

class Crawler:

    def __init__(
            self,
            genre_terms,
            content_terms,
            custom_similarity = 0.0,
            max_seed_pages = 100, 
            max_visited_pages = 5, 
            genre_weight = 0.7, 
            content_weight = 0.3, 
            url_weight = 0.5, 
            genre_content_weight = 0.5, 
            expand_terms = True, 
            heuristic = 'kmeans',
            useProxy = False) -> None:
        
        self.genre_terms = genre_terms
        self.content_terms = content_terms
        self.similarity = custom_similarity
        self.max_seed_pages = max_seed_pages
        self.max_visited_pages = max_visited_pages
        self.genre_weight = genre_weight
        self.content_weight = content_weight
        self.url_weight = url_weight
        self.genre_content_weight = genre_content_weight
        self.expand_terms = expand_terms
        self.heuristic = heuristic
        self.use_proxy = useProxy
        self.frontier = Frontier()

    def collect(self):
        collection = self.generateSeedPages(self.genre_terms, self.content_terms)
        self.calcSimilrityThreshold()
        return collection
    
    def calcSimilrityThreshold(self):
        if self.similarity != 0.0:
            return
        
        similarity = Similarity()
        self.similarity = similarity.calcSimilatiry(self.frontier.getAllPages(), self.genre_terms, self.content_terms, self.heuristic)

    def addSeedUrls(self, urls):
        for url in urls:
            result = Util.getPageContent(url)
            if result:
                page = Page(url, 1.0, result[1], result[0])
                self.frontier.addPage(page)
    
    def generateSeedPages(self, contents, genres):
        if len(contents) > 0 and len(genres) > 0:
            # using unionFirst heuristic
            query = genres[0] + ' ' + contents[0]
            urls = self.simpleDDGSearch(query)

            for counter, url in enumerate(urls):
                if counter > 10: break 

                result = Util.getPageContent(url)
                if result:
                    page = Page(url, 1.0, result[1], result[0])
                    self.frontier.addPage(page)
            
            return urls

    def simpleDDGSearch(self, query):
        headers = {
            'User-agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.102 Safari/537.36 Edge/18.19582"
        }
        params = {
            "q": query,
        }

        html = requests.get('https://html.duckduckgo.com/html', headers=headers, params=params)
        soup = BeautifulSoup(html.text, 'lxml')

        urls = []

        for result in soup.select('.result__body'):
            
            # title = result.select_one('.result__a').text
            
            try:
                url = result.select_one('.result__snippet')['href'].replace('//', '')
                url = Util.parseUrl(url)
                urls.append(url)
            except: 
                url = None
            
        return urls

    def google_search(self, query):
        
        proxy = self.get_socks_proxy()

        result = []

        client = yagooglesearch.SearchClient(
            query,
            tbs="li:1",
            max_search_result_urls_to_return=self.max_visited_pages,
            http_429_cool_off_time_in_minutes=45,
            http_429_cool_off_factor=1.5,
            proxy=proxy,
            verbosity=5,
            verbose_output=True,  # False (only URLs) or True (rank, title, description, and URL)
            yagooglesearch_manages_http_429s=False,
        )

        client.assign_random_user_agent()
        urls = client.search()

        result.append(urls)

        return result
    
    def duckduckgo_serach(self, query):
        proxy = ""
        result = []

        if self.use_proxy:
            proxy = self.get_socks_proxy()

        with DDGS(proxy=proxy, timeout=20) as ddgs:
            for r in ddgs.text(query, max_results=10, region="br-pt"):
                result.append(r['href'])
                time.sleep(1)

        return result

    def get_socks_proxy(self) -> str:
        port = randrange(9050, 9150)
        proxy = f"socks5h://127.0.0.1:{port}"
        
        return proxy

    

