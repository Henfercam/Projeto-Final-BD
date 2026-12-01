
from flask import Flask, render_template, request, redirect, url_for
import mysql.connector
import qrcode
import io
import base64

app = Flask(__name__)


# CONEXÃO COM MYSQL

def conectar():

    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Helena/0611",
        database="linguagem_flores"
    )


# PÁGINA INICIAL

@app.route("/")
def inicio():

    return render_template("index.html")


# DICIONÁRIO

@app.route("/dicionario")
def dicionario():

    return render_template("dicionario.html")


# CRIAÇÃO

@app.route("/criacao", methods=["GET", "POST"])
def criacao():

    qr_code = None

    if request.method == "POST":

        nome = request.form.get("nome")
        mensagem = request.form.get("mensagem")

        flores = [
            request.form.get("flor1") or None,
            request.form.get("flor2") or None,
            request.form.get("flor3") or None,
            request.form.get("flor4") or None
        ]

        if not nome or not mensagem or not any(flores):
            return "Preencha o nome, a mensagem e escolha pelo menos uma flor."

        conexao = conectar()
        cursor = conexao.cursor()

        sql = """
            INSERT INTO buques
            (nome, mensagem, flor1, flor2, flor3, flor4)
            VALUES (%s, %s, %s, %s, %s, %s)
        """

        valores = (nome, mensagem, *flores)

        cursor.execute(sql, valores)

        conexao.commit()

        cursor.close()
        conexao.close()

        dados = f"""
        Nome do buquê: {nome}
        Flores: {', '.join(['Flor ' + f for f in flores if f])}
        Mensagem: {mensagem}
        """

        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=10,
            border=4
        )

        qr.add_data(dados)
        qr.make(fit=True)

        imagem = qr.make_image(
            fill_color="black",
            back_color="white"
        )

        arquivo = io.BytesIO()
        imagem.save(arquivo, format="PNG")
        arquivo.seek(0)

        qr_code = base64.b64encode(
            arquivo.getvalue()
        ).decode("utf-8")

    return render_template(
        "criacao.html",
        qr_code=qr_code
    )


# HISTÓRICO

@app.route("/historico")
def historico():

    conexao = conectar()
    cursor = conexao.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM buques ORDER BY data_criacao DESC"
    )

    buques = cursor.fetchall()

    cursor.close()
    conexao.close()

    return render_template(
        "historico.html",
        buques=buques
    )


# EXCLUIR BUQUÊ

@app.route("/deletar/<int:id>", methods=["POST"])
def deletar(id):

    conexao = conectar()
    cursor = conexao.cursor()

    cursor.execute(
        "DELETE FROM buques WHERE id = %s",
        (id,)
    )

    conexao.commit()

    cursor.close()
    conexao.close()

    return redirect(url_for("historico"))


if __name__ == "__main__":
    app.run(debug=True)
