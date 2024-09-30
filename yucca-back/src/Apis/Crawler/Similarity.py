import warnings
from sklearn.cluster import KMeans, Birch
from sklearn.metrics import silhouette_score
from sklearn.feature_extraction.text import TfidfVectorizer
from ...Utils.util import Util
from .Yucca import Page

class Similarity:

    def __init__(self):
        warnings.filterwarnings("ignore", category=UserWarning)
    
    def calcSimilatiry(self, pages: list[Page], genre: list, content: list, method: str):

        try:
            similarities = self.calcCossineSimilarity(pages, genre, content)
            
            if method == 'kmeans':
                kmeans = KMeans(n_clusters=2).fit(similarities)
                similarity = kmeans.cluster_centers_[0][0] if kmeans.cluster_centers_[0][0] < kmeans.cluster_centers_[1][0] else kmeans.cluster_centers_[1][0]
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
            sim = self.cossineSimilarity(page, genre, content, 0.5, 0.5)
            similarities.append([sim])
        
        return similarities
    
    def cossineSimilarity(self, page: Page, genre: list, content: list, genreWeight: float, contentWeight: float):
        corpus1 = [page.getContent()] + genre
        corpus2 = [page.getContent()] + content

        m1 = self.calcSimMatrix(corpus1)
        m2 = self.calcSimMatrix(corpus2)

        genreSim = self.calcLineSimilarity(m1[0])
        contentSim = self.calcLineSimilarity(m2[0])

        return (genreSim * genreWeight) + (contentSim * contentWeight)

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
    
    def calcUrlSimilarity(self, page: Page, genre: list, content: list):
        return self.calcGenericTextSim(Util.stripUrl(page.getUrl()), genre, content)
    
    def linkContextSimilarity(self, anchorText: str, title: str, url: str, genre: list, content: list):
        urlSim = self.calcGenericTextSim(url, genre, content)

        if anchorText and title:
            anchorTextSim = self.calcGenericTextSim(anchorText, genre, content)
            titleSim = self.calcGenericTextSim(title, genre, content)
            return ((1 * anchorTextSim) + (4 * titleSim) + (2 * urlSim)) / ( 1 + 4 + 2 )
        
        elif anchorText and not title:
            anchorTextSim = self.calcGenericTextSim(anchorText, genre, content)
            return ((1 * anchorTextSim) + (2 * urlSim)) / ( 1 + 2 )
        
        elif not anchorText and title:
            titleSim = self.calcGenericTextSim(title, genre, content)
            return ((2 * titleSim) + (1 * urlSim)) / ( 2 + 1 )
        
        else:   
            return urlSim

    def calcGenericTextSim(self, text: str, genre: list, content: list):
        corpus1 = [text] + genre
        corpus2 = [text] + content
        
        m1 = self.calcSimMatrix(corpus1)
        m2 = self.calcSimMatrix(corpus2)

        genreSim = self.calcLineSimilarity(m1[0])
        contentSim = self.calcLineSimilarity(m2[0])

        return (genreSim + contentSim) / 2