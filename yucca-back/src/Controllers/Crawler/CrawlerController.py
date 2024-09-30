import json
import time
import csv
from openpyxl import Workbook
from ...Apis.Crawler.Crawler import Crawler
from ...Apis.CreateTerms.architecture import createTempDir
from ...Apis.CreateTerms.architecture import createZipFile
from ...Apis.CreateTerms.architecture import removeTempDir

class CrawlerController:

    def crawler_start(self, data):
        try:
            if not data is None:
                if type(data) == dict:
                    json_data = data
                else:   
                    json_data = json.loads(data)

                if 'content' in json_data:
                    self.content = json_data['content']
                else:
                    self.content = []

                if 'genre' in json_data:
                    self.genre = json_data['genre']
                else:
                    self.genre = []

                if 'seedUrls' in json_data:
                    self.seed_urls = json_data['seedUrls']
                else:
                    self.seed_urls = []

                if 'customSimilarity' in json_data:
                    self.custom_similarity = json_data['customSimilarity']
                else:
                    self.custom_similarity = 0.0

                if 'config' in json_data:
                    self.max_seed_pages = json_data['config']['maxSeedPages']
                    self.max_visited_pages = json_data['config']['maxVisitedPages']
                    self.genre_weight = json_data['config']['genreWeight']
                    self.content_weight = json_data['config']['contentWeight']
                    self.url_weight = json_data['config']['urlWeight']
                    self.genre_content_weight = json_data['config']['genreContentWeight']
                    self.expand_terms = json_data['config']['expandTerms']
                    self.heuristic = json_data['config']['heuristic']
                else:
                    raise Exception('Incomplete parameters [config]')
                
                
                crawler = Crawler(
                    self.genre,
                    self.content,
                    self.custom_similarity,
                    self.max_seed_pages,
                    self.max_visited_pages,
                    self.genre_weight,
                    self.content_weight,
                    self.url_weight,
                    self.genre_content_weight,
                    self.expand_terms,
                    self.heuristic,
                    useProxy=True
                )

                if self.seed_urls:
                    crawler.addSeedUrls(self.seed_urls)

                pages = crawler.collect()
                
                collection = []
                for index, page in enumerate(reversed(pages)):
                    obj = {
                        "id": index,
                        "url": page.getUrl(),
                        "similarity": page.getScore()
                    }
                    collection.append(obj)
                    
                result = {
                    "collection": collection,
                    "terms": {
                        "genre": self.genre,
                        "content": self.content
                    },
                    "config": {
                        "max_seed_pages": self.max_seed_pages,
                        "max_visited_pages": self.max_visited_pages,
                        "genre_weight": self.genre_weight,
                        "content_weight": self.content_weight,
                        "url_weight": self.url_weight,
                        "genre_content_weight": self.genre_content_weight,
                        "expand_terms": self.expand_terms,
                        "heuristic": self.heuristic,
                    },
                    "seeds_urls": self.seed_urls,
                    "similarity": crawler.similarity,
                }

                return result
            else:
                raise Exception('Incomplete parameters [empty or invalid body]')
            
        except Exception as e:
            raise Exception(str(e))
    
    def download_collection(self, data, ip):
        try:
            
            if not data is None:

                if type(data) == dict:
                    json_data = data
                else:   
                    json_data = json.loads(data)

                if 'collection' in json_data:
                    self.collection = json_data['collection']
                else:
                    self.collection = None

                self.ip = ip.replace(".", "")
                self.temp_sufix = self.ip + str(time.time()).replace(".", "")

                temp_dir = createTempDir(self.temp_sufix)
                
                txt_file = f"{temp_dir}/collection.txt"
                xlsx_file = f"{temp_dir}/collection.xlsx"
                csv_file = f"{temp_dir}/collection.csv"
                zip_file = f"{temp_dir}/collection.zip"

                workbook = Workbook()
                sheet = workbook.active
                sheet.title = "Yucca - Coleção de páginas"

                headers = [
                    "URL",
                    "Similaridade",
                ]

                for col_num, column_title in enumerate(headers, 1):
                    sheet.cell(row=1, column=col_num, value=column_title)

                for row_num, elem in enumerate(self.collection, 2):
                    sheet.cell(row=row_num, column=1, value=elem["url"])
                    sheet.cell(row=row_num, column=2, value=elem["similarity"])

                with open(txt_file, 'w') as f:
                    for line in self.collection:
                        line = line['url'].strip()
                        if line:
                            f.write(str(line) +"\n")

                workbook.save(xlsx_file)

                with open(csv_file, 'w', newline="") as file_handle:
                    csv_writer = csv.writer(file_handle)
                    for row in sheet.iter_rows():
                        csv_writer.writerow([cell.value for cell in row])

                files_to_zip = [txt_file, xlsx_file, csv_file]

                if not createZipFile(files_to_zip, zip_file):
                    raise Exception('Could not create the collection!')

                data = ''
                with open(zip_file, 'rb') as f:
                        data = f.readlines()

                removeTempDir(temp_dir)

                return data
            else:
                raise Exception('Incomplete parameters [empty or invalid body]')

        except Exception as e:
            raise Exception(str(e))