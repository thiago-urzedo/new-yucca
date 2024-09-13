
class Page: 

    def __init__(self, url: str, score: float = 0.0, content = "", html = "") -> None:
        self.url = url
        self.score = score
        self.content = content
        self.html = html

    def getScore(self):
        return self.score

    def setScore(self, score: float):
        self.score = score

    def getContent(self):
        return self.content
    
    def setContent(self, content):
        self.content = content

class Frontier:
    
    def __init__(self):
        self.pages: list[Page] = []

    def getAllPages(self) -> list:
        return self.pages
    
    def addPage(self, page: Page):
        pages_copy = self.pages.copy()
        pages_copy.append(page)
        self.pages = sorted(pages_copy, key=lambda x: x.getScore())
    
    def removePage(self) -> bool:
        page = None
        if not self.isEmpty():
            page = self.pages.pop(0)
        
        return page
    
    def isEmpty(self):
        return len(self.pages) == 0
    