import yake 

def result(location): 
    # Parte para abrir o arquivo para uso
    with open(location, encoding="utf8") as arquivo:
        text = arquivo.read()

    # Funcao para criar stopwords personalizada
    with open("stopwords_my.txt", encoding='utf-8') as stop_fil:
        stopwords = set( stop_fil.read().lower().split("\n") )

    kw_extractor = yake.KeywordExtractor(stopwords = stopwords, top=100)
    keywords = kw_extractor.extract_keywords(text.lower())
    return keywords
