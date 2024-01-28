from random import randrange
from duckduckgo_search import DDGS
import yagooglesearch
import time

class Crawler:

    def __init__(
            self, 
            max_seed_pages = 100, 
            max_visited_pages = 5, 
            genre_weight = 0.7, 
            content_weight = 0.3, 
            url_weight = 0.5, 
            genre_content_weight = 0.5, 
            expand_terms = True, 
            heuristic = 'kmeans') -> None:
        
        self.max_seed_pages = max_seed_pages
        self.max_visited_pages = max_visited_pages
        self.genre_weight = genre_weight
        self.content_weight = content_weight
        self.url_weight = url_weight
        self.genre_content_weight = genre_content_weight
        self.expand_terms = expand_terms
        self.heuristic = heuristic

    def google_search(self, genres, contents):
        
        proxy = self.get_socks_proxy()
        print(proxy)

        result = []

        for genre in genres:
            for content in contents:
                query = f"{genre} {content}"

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
    
    def duckduckgo_serach(self, genres, contents):
        proxy = self.get_socks_proxy()
        print(proxy)

        result = []

        for genre in genres:
            for content in contents:
                query = f"{genre} {content}"

                with DDGS(proxies=proxy, timeout=20) as ddgs:
                    for r in ddgs.text(query, max_results=self.max_visited_pages, region="br-pt"):
                        result.append(r['href'])
                        time.sleep(2)
                        

        return result

    def get_socks_proxy(self) -> str:
        port = randrange(9050, 9150)
        proxy = f"socks5h://127.0.0.1:{port}"
        
        return proxy


