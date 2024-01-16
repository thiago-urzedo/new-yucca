from bs4 import BeautifulSoup
import re 
import nltk

def remover_caracteres_especiais(texto):
    # Substitui dígitos, pontuação, aspas e outros caracteres especiais por uma string vazia, mantendo os espaços
    texto_limpo = re.sub(r'[\d!"#$%&\'()*+,./:;<=>?@\[\\\]^_`{|}~\"\“\-\°\–]+', ' ', texto)
    
    # Remove espaços em branco extras
    texto_limpo = ' '.join(texto_limpo.split())
    
    return texto_limpo if texto_limpo else None

def contar_palavras(texto):
    if texto:
        palavras = texto.split()
        return len(palavras)
    return None

def remover_stopwords(frase):
    # Divide a frase em palavras
    palavras = frase.split()
    
    # Obtém as stopwords da língua desejada
    # Funcao para criar stopwords personalizada
    with open("stopwords_my.txt", encoding='utf-8') as stop_fil:
        stopwords = set( stop_fil.read().lower().split("\n") )

    # Remove as stopwords da frase
    palavras_sem_stopwords = [palavra for palavra in palavras if palavra.lower() not in stopwords]
    
    # Junta as palavras novamente em uma frase
    frase_sem_stopwords = ' '.join(palavras_sem_stopwords)

    # Remove espaços em branco extras
    frase_sem_stopwords = ' '.join(frase_sem_stopwords.split())
    
    return frase_sem_stopwords if frase_sem_stopwords else None

def selecao_termos_tag(name, type):
    html = open(name, 'r').read()
    bs = BeautifulSoup(html,"html.parser")
    if type == "url":
        tagWords = bs.findAll("h2")
    if type == "pdf":
        tagWords = bs.findAll("span", style=lambda value: value and "font-weight:bold" in value)
    listWords = []
    if tagWords:
        for tag in tagWords:
            token = remover_caracteres_especiais(tag.text)
            if token and (contar_palavras(token) <= 3):
                token = remover_stopwords(token)
                if token:
                    listWords.append(token.lower())
    return listWords

# Método média peso
def averageWeightMethod(list, tam):
    return {k:(v/tam) for (k,v) in list.items()}

# Método média modificada peso
def modifiedMeanWeightMethod(list, tam):
    return {k: ((v/tam)/v) for (k,v) in list.items()}

def main(files, type, metodo):
    listWords = []
    # Adiciona palavras recuperadas pelas tags em uma lista
    for document in files:
        words = selecao_termos_tag(document, type)
        listWords.append(words)

    # Transformando várias listas em uma só
    oneList = [item for sublista in listWords for item in sublista]
    # Define a frequencia dos termos:
    freqWords = nltk.FreqDist(t.lower() for t in oneList)
    termosFinais = {}
    it = 0
    for (x,y) in freqWords.items():
        if it < 12:
            termosFinais[x] = y
            it += 1

    totalFiles = len(files)
    if metodo == 'media':
        keywords = averageWeightMethod(termosFinais,totalFiles)
    elif metodo ==  'modificada':
        keywords = modifiedMeanWeightMethod(termosFinais,totalFiles)

    sorted_tuples = sorted(termosFinais.items(), key=lambda item: item[1], reverse=True)
    keywords = dict(sorted_tuples)
    # Inverter os valores dos itens do dicionário
    inverted_data = {key: 1 / value for key, value in keywords.items()}
    return inverted_data
