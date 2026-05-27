from flask import Flask, request, jsonify, send_from_directory
import requests
import xml.etree.ElementTree as ET
from openai import OpenAI
import os

app = Flask(__name__, static_folder='../frontend/dist', static_url_path='')

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)

XML_URL = "https://xpicer.nyc3.cdn.digitaloceanspaces.com/socd_shippingdiscount.xml"

products = []
try:
    response = requests.get(XML_URL, timeout=10)
    if response.status_code == 200:
        root = ET.fromstring(response.text)
        products = root.findall(".//item")
    else:
        print(f"Erro ao carregar o XML: Status {response.status_code}")
except Exception as e:
    print(f"Erro ao processar o XML: {e}")


def search_product_in_xml(user_message: str) -> str | None:
    lower = user_message.lower()
    for item in products:
        title_el = item.find("title")
        if title_el is None:
            continue
        title = title_el.text.lower() if title_el.text else ""
        synonyms = [
            s.text.lower()
            for s in item.findall("synonyms/synonym")
            if s.text
        ]
        if title in lower or any(syn in lower for syn in synonyms):
            price_el = item.find("g:price", namespaces={"g": "http://base.google.com/ns/1.0"})
            link_el = item.find("link")
            price = price_el.text if price_el is not None else "N/A"
            link = link_el.text if link_el is not None else "#"
            return (
                f"Encontrei um produto para você: **{title_el.text}** "
                f"— Preço: R${price} — Link: {link}"
            )
    return None


def get_gpt_response(user_message: str) -> str:
    try:
        product_response = search_product_in_xml(user_message)
        if product_response:
            return product_response

        result = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {
                    "role": "system",
                    "content": (
                        "Você é um assistente virtual da SOCD, uma loja online. "
                        "Ajude os usuários a encontrar produtos e responda perguntas gerais "
                        "de forma educada e profissional em português brasileiro."
                    ),
                },
                {"role": "user", "content": user_message},
            ],
            max_tokens=300,
        )
        return result.choices[0].message.content.strip()
    except Exception as e:
        print(f"Erro ao chamar a API da OpenAI: {e}")
        return "Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente!"


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_spa(path: str):
    if path and os.path.exists(os.path.join(app.static_folder, path)):  # type: ignore[arg-type]
        return send_from_directory(app.static_folder, path)  # type: ignore[arg-type]
    return send_from_directory(app.static_folder, "index.html")  # type: ignore[arg-type]


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    user_message = data.get("message", "").strip()
    if not user_message:
        return jsonify({"response": "Por favor, envie uma mensagem."}), 400
    return jsonify({"response": get_gpt_response(user_message)})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080, debug=False)
