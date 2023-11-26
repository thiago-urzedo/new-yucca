from flask import request, make_response


def teste_busca():
    try:
        response = {"relevantes":[]}
        return make_response(response, 200)
    except Exception as e:
        print(str(e))
        return []

