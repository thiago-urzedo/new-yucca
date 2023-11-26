from flask import request

from ....app import app
from ...Controllers.Test.TestController import teste_busca

@app.route("/busca", methods=['GET', 'POST'])
def list_create_accounts():
    if request.method == 'GET' or request.method == 'POST':
        print(teste_busca())
        return teste_busca()
    else: 
        return 'Method is Not Allowed'
