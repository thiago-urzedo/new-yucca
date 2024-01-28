from . import yake_project
from . import seg_parte
from collections import defaultdict
import statistics
from simplemma import lemmatize
import tempfile
import shutil
import os
from zipfile import ZipFile

ALLOWED_EXTENSIONS = {'pdf'}

def formatNameFileTxt(name, temp_dir):
    return f"{temp_dir}/{name}.txt"
    #return "entrada/%s.txt" % name
    
def formatNameFileHTML(name, temp_dir):
    return f"{temp_dir}/{name}.html"
    #return "entrada/%s.html" % name

def createTempDir(temp_sufix):
    path = tempfile.mktemp(temp_sufix, prefix = 'yucca')
    os.umask(0)
    os.makedirs(path, mode=0o777, exist_ok=False)
    return path

def removeTempDir(dir):
    shutil.rmtree(dir)

def createZipFile(files_to_zip, zip_name) -> bool:
    with ZipFile(zip_name, 'w') as zip_object:
        for file in files_to_zip:
            zip_object.write(file, os.path.basename(file))
    
    if os.path.exists(zip_name):
        return True
    else:
        return False

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def limparPasta(pasta):
    # Remove todos os arquivos e subpastas dentro da pasta, mantendo a pasta em si
    shutil.rmtree(pasta)
    os.mkdir(pasta)  # Cria a pasta vazia novamente

def checkSizeOfDictionaryValues(list):
    return {k:v for (k,v) in list.items() if len(v) > 1}

# Método menor peso
def leastWeightMethod(list):
    return {k:min(v) for (k,v) in list.items()}

# Método média peso
def averageWeightMethod(list):
    return {k:statistics.median(v) for (k,v) in list.items()}

# Método média modificada peso
def modifiedMeanWeightMethod(list):
    return {k: (statistics.median(v)/len(v)) for (k,v) in list.items()}

# ------------------------- Passo 5 ------------------------- #
def aplicarLemma(info):
    # Remover os lemmas
    infoFinal = {}
    lemas_vistos = {}
    for palavra,value in info.items():
        lema = lemmatize(palavra, lang=('pt', 'en', 'es'), greedy=True)
        if lema not in lemas_vistos:
            lemas_vistos[lema] = palavra
            infoFinal[palavra] = value
    return infoFinal

def tratamentoFrases(info):
    contetTermsList = info
    contentList = {}
    # MEXER AQUI - PALAVRA ANTES DE FRASE CM PESO MENOR, MANTE-LAS
    for (item, value) in contetTermsList.items():
        if ' ' in item:  # Verifica se é uma frase
            if item not in contentList:
                contentList[item] = 1
            else:
                contentList[item] += 1
        else:  # É uma palavra isolada
            esta_em_frase = False
            for (frase,valueFrase) in contetTermsList.items():
                if ' ' in frase and item in frase:  # Verifica se a palavra está contida em alguma frase
                    esta_em_frase = True
                    if value < valueFrase:
                        contentList[item] = 1
                    break
            if not esta_em_frase:  # A palavra não está contida em nenhuma frase
                if item not in contentList:
                    contentList[item] = 1
                else:
                    contentList[item] += 1
    return contentList


# ------------------------- MAIN ------------------------- #
def createTerms(numeroArquivos, method, type, temp_dir): 
# ------------------------- Passo 01, 03 e 04 ------------------------- #
    keywordsResult = []
    for contador in range(numeroArquivos):
        keywordsResult.append(yake_project.result(formatNameFileTxt(contador, temp_dir)))
    keywordsDict = defaultdict(list)
    for item in keywordsResult:
        for (x,y) in item:
            keywordsDict[x].append(y)
    if numeroArquivos > 1:
        keywordsCombination = checkSizeOfDictionaryValues(keywordsDict)
    else:
        keywordsCombination = keywordsDict

# ------------------------- Passo 04 e 07 ------------------------- #
    if method == 'media':
        keywords = averageWeightMethod(keywordsCombination)
    elif method ==  'modificada':
        keywords = modifiedMeanWeightMethod(keywordsCombination)
    else:
        keywords = leastWeightMethod(keywordsCombination)
# ------------------------- Passo 6 ------------------------- #
    arquivosTag = []
    for contador in range(numeroArquivos):
        arquivosTag.append(formatNameFileHTML(contador, temp_dir))

    termosTag = seg_parte.main(arquivosTag, type, method)
    termosTagLemma = [lemmatize(palavra, lang=('pt', 'en', 'es'), greedy=True) for palavra in termosTag]
# ------------------------- Passo 8 ------------------------- #
    sorted_tuples = sorted(keywords.items(), key=lambda item: item[1])
    termos = dict(sorted_tuples)

    conteudoLemma = aplicarLemma(termos)
    conteudo = tratamentoFrases(conteudoLemma)

    generoLemma = aplicarLemma(termosTag)
    generoFinal = tratamentoFrases(generoLemma)

# ------------------------- Passo 9 ------------------------- #
    # Manter os 5 primeiros termos de conteúdo
    topsConteudos = {}
    parametro = 0.185
    for (x,y) in conteudo.items():
        if y < parametro:
            topsConteudos[x] = y

    # Remove os termos comum entre gênero e conteúdo
    contentTerms = {palavra: valor for palavra, valor in conteudo.items() if palavra not in generoFinal if lemmatize(palavra, lang=('pt', 'en', 'es'), greedy=True) not in termosTagLemma}

    generoTerms = {palavra: valor for palavra, valor in generoFinal.items() if palavra not in topsConteudos}

    topsConteudos.update(contentTerms)

    # Criar um dicionário com a chave desejada e a lista como valor
    conteudoFinal = list(topsConteudos.keys())
    generoFinalFinal = list(generoTerms.keys())
    
    conteudo_dic = conteudoFinal[:12]
    genero_dic = generoFinalFinal[:12]

    # TODO: Aonde isso é usado?
    conteudoComPeso = {palavra: valor for palavra, valor in termos.items() if palavra in topsConteudos}

    ret = {
        'conteudo': conteudo_dic,
        'genero': genero_dic,
        #'conteudoComPeso': conteudoComPeso
    }

    removeTempDir(temp_dir)

    return ret
    
    