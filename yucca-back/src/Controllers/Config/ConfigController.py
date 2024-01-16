import json
import time
from ....config import config
from ...Apis.CreateTerms.architecture import createTerms
from ...Apis.CreateTerms.conversor import converterURL
from ...Apis.CreateTerms.conversor import converterPDF

class ConfigController:

    def __init__(self):
        self.upload_folder = config['production'].UPLOAD_FOLDER

    def config_terms(self, data, ip):
        try:
            
            if not data is None:

                self.ip = ip.replace(".", "")

                self.temp_sufix = self.ip + str(time.time()).replace(".", "")

                self.config_method = data.form.get("method", None)
                if not self.config_method:
                    raise Exception('Incomplete parameters [method]')
                
                result = {
                    'conteudo': [],
                    'genero': [],
                }

                if self.config_method == "URL":
                    urls = data.form.get("urls", None)
                    if not urls:
                        raise Exception('Incomplete parameters [urls]')
                    else:
                        self.urls = urls.split(",")

                    temp_dir = converterURL(self.urls, self.temp_sufix)
                    result = createTerms(len(self.urls), "menor", "url", temp_dir)

                else:
                    self.pdfs = data.files.getlist("pdfs", None)
                    if not self.pdfs:
                        raise Exception('Incomplete parameters [pdfs]')
                    
                    temp_dir = converterPDF(self.pdfs, self.temp_sufix)
                    result = createTerms(len(self.pdfs), "menor", "pdf", temp_dir)

                return result
            else:
                raise Exception('Incomplete parameters [empty or invalid body]')

        except Exception as e:
            raise Exception(str(e))
        