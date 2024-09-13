from sklearn.cluster import KMeans, Birch
from sklearn.metrics import silhouette_score
from sklearn.feature_extraction.text import TfidfVectorizer
from ...Utils.util import Util

from .Frontier import Page

class Similarity:

    def __init__(self):
        return
    
    def calcSimilatiry(self, pages: list[Page], genre: list, content: list, method: str):

        try:
            similarities = self.calcCossineSimilarity(pages, genre, content)
            
            if method == 'kmeans':
                kmeans = KMeans(n_clusters=2).fit(similarities)
                similarity = (kmeans.cluster_centers_[0][0] + kmeans.cluster_centers_[1][0]) / 2
            elif method == 'silhouette':
                kmeans = KMeans(n_clusters=2)
                similarity = silhouette_score(similarities, kmeans.fit_predict(similarities))
            elif method == 'average':
                sum = 0.0
                for elem in similarities:
                    sum += elem[0]
                similarity = sum / len(similarities)
            elif method == 'birch':
                birch = Birch(branching_factor=3, threshold=0.3).fit(similarities)
                similarity = birch.subcluster_centers_[0][0]
            else:
                raise Exception('Invalid similarity method')
            
        except Exception as e:
            print(e)
            similarity = 0.0
        
        return similarity

    def calcCossineSimilarity(self, pages: list[Page], genre: list, content: list):

        similarities = []
        for page in pages:
            corpus1 = [page.content] + genre
            corpus2 = [page.content] + content

            m1 = self.calcSimMatrix(corpus1)
            m2 = self.calcSimMatrix(corpus2)

            genreSim = self.calcLineSimilarity(m1[0])
            contentSim = self.calcLineSimilarity(m2[0])
            
            similarities.append([(genreSim + contentSim) / 2])
        
        return similarities

    def calcSimMatrix(self, corpus):
        vect = TfidfVectorizer(min_df=1, stop_words=Util.getStopwords())                                                                                                                                                                                                   
        tfidf = vect.fit_transform(corpus)
        return (tfidf * tfidf.T).toarray()
    
    def calcLineSimilarity(self, list):
        length = len(list)
        if length == 0:
            return 0.0

        sim = 0
        for index, elem in enumerate(list):
            if index == 0: continue
            sim += list[index]
        
        return sim / (length - 1)
    