from sklearn.metrics.pairwise import cosine_similarity
from sklearn.cluster import KMeans
from sklearn.cluster import Birch
import requests
from bs4 import BeautifulSoup

from .Frontier import Page

class Similarity:

    def __init__(self):
        return
    
    def calcSimilatiry(self, pages: list[Page], genre: list, content: list, method: str):

        similarities = self.calcCossineSimilarity(pages, genre, content)

        if method == 'kmeans':
            pass
        elif method == 'silhouette':
            pass
        elif method == 'average':
            pass
        elif method == 'birch':
            pass
        else:
            raise Exception('Invalid similarity method')

    def calcCossineSimilarity(self, pages: list[Page], genre: list, content):

        headers = {
            'user-agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.102 Safari/537.36 Edge/18.19582"
        }

        for page in pages:
            print(page.url)
            result = requests.get(page.url, headers=headers)

            print()
            print(result)
            print()