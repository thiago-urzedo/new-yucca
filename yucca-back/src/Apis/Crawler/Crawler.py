from random import randrange
from ddgs import DDGS
import yagooglesearch
import re
from bs4 import BeautifulSoup
from .Yucca import Page
from .Yucca import Frontier
from .Yucca import Repository
from .Similarity import Similarity
from ...Utils.util import Util

# Buscadores usados pela biblioteca ddgs para gerar as páginas-semente, em ordem de preferência.
# O DuckDuckGo foi removido da lista porque passou a bloquear buscas automatizadas.
SEED_SEARCH_BACKENDS = ("google", "bing")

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
            # using unionFirst heuristic
            query = self.genre_terms[0] + ' ' + self.content_terms[0]

            # Busca mais resultados do que o necessário, já que algumas páginas podem falhar ao serem baixadas
            urls = self.searchSeedUrls(query, self.max_seed_pages * 3)

            for url in urls:
                if self.frontier.getPageCount() >= self.max_seed_pages: break

                result = Util.getPageContent(url)
                if result:
                    page = Page(url, 1.0, result[1], result[0])
                    self.frontier.addPage(page)

    def searchSeedUrls(self, query, max_results):
        # Tenta cada buscador em ordem, até que um deles retorne resultados
        for backend in SEED_SEARCH_BACKENDS:
            try:
                results = DDGS(timeout=20).text(query, region="br-pt", max_results=max_results, backend=backend)
            except Exception as e:
                print(f"Seed search failed on {backend}: {e}")
                continue

            urls = [result["href"] for result in results if result.get("href")]
            if urls:
                print(f"Seed search: {len(urls)} URLs found on {backend}")
                return urls

        print("Seed search: no URLs found")
        return []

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
    
    def get_socks_proxy(self) -> str:
        port = randrange(9050, 9150)
        proxy = f"socks5h://127.0.0.1:{port}"
        
        return proxy

    

