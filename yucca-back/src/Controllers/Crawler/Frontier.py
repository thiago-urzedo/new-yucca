
class Page: 

    def __init__(self, url: str, score: float) -> None:
        self.url = url
        self.score = score

    def getScore(self):
        return self.score

    def setScore(self, score: float):
        self.score = score

class Frontier:
    
    def __init__(self):
        self.pages: list[Page] = []

    def getAllPages(self) -> list:
        return self.pages
    
    def addPage(self, page: Page):
        self.pages.append(page)
    
    def removePage(self, page: Page) -> bool:
        if page in self.pages:
            self.pages.remove(page)
            return True

        return False
    
    def isEmpty(self):
        return len(self.pages) == 0
    