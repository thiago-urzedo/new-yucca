class Page: 

    def __init__(self, url: str, score: float = 0.0, content = "", html = "") -> None:
        self.url = url
        self.score = score
        self.content = content
        self.html = html

    def getUrl(self):
        return self.url

    def getScore(self):
        return self.score

    def setScore(self, score: float):
        self.score = score

    def getContent(self):
        return self.content
    
    def setContent(self, content):
        self.content = content

    def getHtml(self):
        return self.html
    
    def setHtml(self, html):
        self.html = html

class BaseContainer():

    def __init__(self):
        self.pages: list[Page] = []

    def getAllPages(self) -> list[Page]:
        return self.pages
    
    def addPage(self, page: Page):
        pages_copy = self.pages.copy()
        pages_copy.append(page)
        self.pages = sorted(pages_copy, key=lambda x: x.getScore())

    def checkIfPageExists(self, newPage: Page):
        pages = self.getAllPages()
        for page in pages:
            if page.getUrl() == newPage.getUrl():
                return True
        return False
    
    def getPageCount(self) -> int:
        return len(self.pages)

class Frontier(BaseContainer):
    
    def __init__(self):
        self.pages: list[Page] = []

    def removePage(self) -> Page | None:
        page = None
        if not self.isEmpty():
            page = self.pages.pop()
        
        return page
    
    def isEmpty(self):
        return len(self.pages) == 0
    
class Repository(BaseContainer):

    def __init__(self):
        self.pages: list[Page] = []
