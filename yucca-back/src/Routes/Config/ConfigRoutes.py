from flask import request, make_response
from ....app import app
from ...Controllers.Config.ConfigController import ConfigController
from ...Utils.util import Util

@app.route("/configure/terms", methods=['POST'])
def configure_terms():
    try:
        data = request
        ip = Util.get_visitor_ip(request)

        controller = ConfigController()
        response = controller.config_terms(data, ip)

        return make_response(response, 200)

    except Exception as e:
        print(str(e))
        response = {"error": str(e)}
        return make_response(response, 500)