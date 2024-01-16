from bs4 import BeautifulSoup
import requests
from . import architecture
import aspose.words as aw
import pdftotext
import os
from werkzeug.utils import secure_filename


# --------------- Conversor de URL para HTML/TXT --------------------

def funcConversor(url, it, temp_dir):
    txt = architecture.formatNameFileTxt(it, temp_dir)
    html = architecture.formatNameFileHTML(it, temp_dir)
    response = requests.get(url)
    html_content = response.text
    soup = BeautifulSoup(html_content, 'html.parser')

    # Encontrar e remover o header
    header_element = soup.find('header')
    if header_element:
        header_element.decompose()

    # Encontrar e remover o footer
    footer_element = soup.find('footer')
    if footer_element:
        footer_element.decompose()
    
    main_content = soup.get_text()

    # Imprimir o conteúdo sem as linhas em branco
    lines = main_content.split('\n')

    with open(txt, 'w') as f:
        for line in lines:
            line = line.strip()  # Remover espaços em branco no início e no final da linha
            if line:  # Verificar se a linha não está em branco
                f.write(str(line) +"\n")
                
    with open(html, 'w') as f:
        f.write(str(soup.find_all("div")) +"\n")

def converterURL(urls, temp_sufix):
    temp_dir = architecture.createTempDir(temp_sufix)
    it = 0 
    for url in urls:
        funcConversor(url, it, temp_dir)
        it += 1
    
    return temp_dir

# --------------- Conversor de PDF para HTML/TXT --------------------

def remove_files_with_extension(folder_path, file_extension):
    for filename in os.listdir(folder_path):
        if filename.endswith(file_extension):
            file_path = os.path.join(folder_path, filename)
            os.remove(file_path)

def funcConversorPDF(pdfEntrada, it, temp_dir):
    txt = architecture.formatNameFileTxt(it, temp_dir)
    pdfCaminho = architecture.formatNameFileHTML(it, temp_dir)
    document = aw.Document(pdfEntrada)
    document.save(pdfCaminho)

    # Ler o arquivo de entrada
    with open(pdfEntrada, "rb") as f:
        pdf = pdftotext.PDF(f)
    # Converte o arquivo no formato txt
    with open(txt, 'w') as f:
        f.write("\n\n".join(pdf))

def savePdf(pdf, temp_dir):
    full_path = ''
    if architecture.allowed_file(pdf.filename):
        filename = secure_filename(pdf.filename)
        full_path = os.path.join(temp_dir, filename)
        pdf.save(full_path)
    else:
        raise Exception('Error when trying to save the PDF!')
    
    return full_path

def converterPDF(pdfs, temp_sufix):
    temp_dir = architecture.createTempDir(temp_sufix)
    it = 0 
    for pdf in pdfs:
        full_path = savePdf(pdf, temp_dir)
        funcConversorPDF(full_path, it, temp_dir)
        it += 1

    return temp_dir
    
