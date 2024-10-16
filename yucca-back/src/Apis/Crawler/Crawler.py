from random import randrange
from duckduckgo_search import DDGS
import yagooglesearch
import time, requests, re
from bs4 import BeautifulSoup
from .Yucca import Page
from .Yucca import Frontier
from .Yucca import Repository
from .Similarity import Similarity
from ...Utils.util import Util

class Crawler:

    def __init__(
            self,
            genre_terms,
            content_terms,
            custom_similarity = 0.0,
            max_seed_pages = 10, 
            max_visited_pages = 100, 
            genre_weight = 0.7, 
            content_weight = 0.3, 
            url_weight = 0.5, 
            genre_content_weight = 0.5, 
            expand_terms = True, 
            heuristic = 'kmeans',
            useProxy = False) -> None:
        
        self.genre_terms = genre_terms
        self.content_terms = content_terms

        if custom_similarity < 0 or custom_similarity > 1:
            self.similarity = 0.0
        else:
            self.similarity = custom_similarity

        self.max_seed_pages = max_seed_pages
        self.max_visited_pages = max_visited_pages
        
        if (genre_weight + content_weight) > 1:
            self.genre_weight = genre_weight / (genre_weight + content_weight)
            self.content_weight = content_weight / (genre_weight + content_weight)
        else:
            self.genre_weight = genre_weight
            self.content_weight = content_weight
        
        if (url_weight + genre_content_weight) > 1:
            self.url_weight = url_weight / (url_weight + genre_content_weight)
            self.genre_content_weight = genre_content_weight / (url_weight + genre_content_weight)
        else:
            self.url_weight = url_weight
            self.genre_content_weight = genre_content_weight

        self.expand_terms = expand_terms
        self.heuristic = heuristic
        self.use_proxy = useProxy
        self.frontier = Frontier()
        self.repository = Repository()
        self.discarted_pages = Repository()

        self.ddg_params = None

    def collect(self):
        # Gerar as páginas sementes
        print("Generating seed pages")
        self.generateSeedPages()

        print("Calculating similarity threshold")
        # Calcula o limite de similaridade
        self.calcSimilrityThreshold()

        # Expansão de termos
        if self.expand_terms:
            # TODO - Falta implementar a expansão de termos
            pass

        # As páginas semente já foram visitadas
        pages_visited = self.frontier.getPageCount()

        # Remove páginas do Frontier até o mesmo ficar vazio ou atingir o limite de páginas navegadas
        while not self.frontier.isEmpty() and pages_visited < self.max_visited_pages:
            page = self.frontier.removePage()
            if not page: break
            
            print("URL: " + str(page.getUrl()))
            print("Score:" + str(page.getScore()))

            if self.repository.checkIfPageExists(page): 
                print("Already in repository!")
                continue

            if not page.getHtml():
                print("Fetching page content")
                result = Util.getPageContent(page.getUrl())
                if not result: continue

                page.setHtml(result[0])
                page.setContent(result[1])
                pages_visited+=1

            # Verifica se a página é relevante a partir da conbinação das similaridades dos termos de genero, conteudo e url
            print("Checking page relevance")
            pageSim = self.isPageRelevant(page)
            if pageSim:
                # Se for relevante, é adicionada ao repositório com sua similaridade atualizada
                page.setScore(pageSim)
                self.repository.addPage(page)

                # São capturados todos os links contidos na página
                print("Getting all page links")
                soup = BeautifulSoup(page.getHtml(), 'html.parser')
                for link in soup.findAll('a'):
                    anchorText = self.findAnchorText(str(link))
                    title = self.findTitle(str(link))
                    url = self.findUrl(str(link), page.getUrl())

                    # Se a página for válida e não existir no frontier, é adicionada ao frontier
                    newPage = Page(url)
                    if url and not self.frontier.checkIfPageExists(newPage) and not self.discarted_pages.checkIfPageExists(newPage):
                        linkSim = self.calcLinkContextSimilarity(anchorText, title, url)
                        newPage.setScore(linkSim)
                        self.frontier.addPage(newPage)
            else:
                # Se a página não for relevante, é adicionada a um repositório de páginas descartadas
                # para que se otimize o processo de captura
                self.discarted_pages.addPage(page)

            print("Page count: " + str(pages_visited))
            print("---------------------------------")

        print()
        print("Limite de similaridade: " + str(self.similarity))
        print("Páginas relevantes: " + str(self.repository.getPageCount()))
        return self.repository.getAllPages()
    
    def findAnchorText(self, link):
        pattern = re.compile(r"<a[^>]*>(.*?)</a>")
        txt = re.findall(pattern, link)

        if len(txt) > 0:
            return str(txt[0]).strip()

        return ''            

    def findTitle(self, link):
        pattern = re.compile(r"title=\"([^\"]*)\"")
        txt = re.findall(pattern, link)
        
        if len(txt) > 0:
            return str(txt[0]).strip()
        return ''   

    def findUrl(self, link, parentUrl):
        pattern = re.compile(r"href=\"([^\"]*)\"")
        txt = re.findall(pattern, link)
        
        if len(txt) > 0:
            url = str(txt[0]).strip()
            url = re.sub(r'#[^$]*', '', url)
            if url.startswith("http") or url.startswith("www"):
                return url
            else:
                baseUrl = Util.getBaseUrl(parentUrl)
                if baseUrl:
                    return baseUrl + url
                return baseUrl

        return ''   

    def isPageRelevant(self, page: Page):

        similarity = Similarity()
        
        # Calcula e combina as similaridades de gênero e conteúdo
        genreContentSim = similarity.cossineSimilarity(page, self.genre_terms, self.content_terms, self.genre_weight, self.content_weight)
        urlSim = similarity.calcUrlSimilarity(page, self.genre_terms, self.content_terms)

        finalSim = (genreContentSim * self.genre_content_weight) + (urlSim * self.url_weight)

        if finalSim >= self.similarity:
            return  round(finalSim, 4)
        
        return None
    
    def calcLinkContextSimilarity(self, anchorText: str, title: str, url: str):
        similarity = Similarity()
        return similarity.linkContextSimilarity(anchorText, title, url, self.genre_terms, self.content_terms)

    def calcSimilrityThreshold(self):
        if self.similarity != 0.0:
            return
        
        similarity = Similarity()
        self.similarity = round(similarity.calcSimilatiry(self.frontier.getAllPages(), self.genre_terms, self.content_terms, self.heuristic), 4)

    def addSeedUrls(self, urls):
        for url in urls:
            result = Util.getPageContent(url)
            if result:
                page = Page(url, 1.0, result[1], result[0])
                self.frontier.addPage(page)
    
    def generateSeedPages(self):
        if len(self.content_terms) > 0 and len(self.genre_terms) > 0:
            totalPages = 0
            while self.frontier.getPageCount() < self.max_seed_pages and totalPages < self.max_seed_pages:
                # using unionFirst heuristic
                query = self.genre_terms[0] + ' ' + self.content_terms[0]
                urls = self.simpleDDGSearch(query)

                for index, url in enumerate(urls):
                    if self.frontier.getPageCount() >= self.max_seed_pages: break 

                    result = Util.getPageContent(url)
                    if result:
                        page = Page(url, 1.0, result[1], result[0])
                        self.frontier.addPage(page)
                
                totalPages += 30

    def simpleDDGSearch(self, query):
        headers = Util.getDefaultHeaders()
        params = {
            "q": query,
        }

        if self.ddg_params:
            params.update(self.ddg_params)

        html = requests.get('https://html.duckduckgo.com/html', headers=headers, params=params)
        self.ddg_params = Util.getDDGParams(html.text)
        soup = BeautifulSoup(html.text, 'lxml')

        urls = []

        for result in soup.select('.result__body'):
            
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

    

