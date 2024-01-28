from flask import request, make_response, Response
from ....app import app
from ...Controllers.Crawler.CrawlerController import CrawlerController
from ...Utils.util import Util

@app.route("/start/collect", methods=['POST'])
def start_collect():
    try:
        data = request.data

        controller = CrawlerController()
        response = controller.crawler_start(data)

        return make_response(response, 200)

    except Exception as e:
        print(str(e))
        response = {"error": str(e)}
        return make_response(response, 500)

@app.route("/download/collection", methods=['POST'])
def download_collection():
    try:
        data = request.data
        ip = Util.get_visitor_ip(request)

        controller = CrawlerController()
        data = controller.download_collection(data, ip)

        return Response(data, mimetype='application/zip', headers = {
            'Content-Type': 'application/zip',
            'Content-Disposition': 'attachment;filename=collection.zip'
        })

    except Exception as e:
        print(str(e))
        response = {"error": str(e)}
        return make_response(response, 500)
    
