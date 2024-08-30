import numpy as np
from sklearn.cluster import KMeans
from sklearn.cluster import Birch
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer
from ...Utils.util import Util

from .Frontier import Page

# Similarities
# https://stackoverflow.com/questions/8897593/how-to-compute-the-similarity-between-two-text-documents
# https://stackoverflow.com/questions/15173225/calculate-cosine-similarity-given-2-sentence-strings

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

    def calcCossineSimilarity(self, pages: list[Page], genre: list, content: list):

        for page in pages:
            
            # vector = Util.textToVector(page.content)
            vector2 = self.dfIdf2(page.content)
            arr = np.array(genre)
            vector3 = self.dfIdf(arr)
            print(page.url)
            # print(vector)
            # print()
            print(cosine_similarity(vector2.toarray(), vector3.toarray()))

    def dfIdf(self, text):
        vect = TfidfVectorizer()                                                                                                                                                                                                   
        tfidf = vect.fit_transform(text)
        return tfidf
    
    def dfIdf2(self, text: str):
        vect = TfidfVectorizer()                                                                                                                                                                                                   
        tfidf = vect.fit_transform([text])
        return tfidf
    