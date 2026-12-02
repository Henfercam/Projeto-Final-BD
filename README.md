# 🌸 Enciclopédia das Flores

Projeto final da disciplina de Banco de Dados, desenvolvido em dupla.

Uma enciclopédia da linguagem das flores: explore 90 espécies, descubra o
significado e a história de cada uma e monte um buquê com mensagem
personalizada e QR Code.

## Funcionalidades
- **Dicionário:** catálogo de 90 flores com imagem e significado, com filtro
  por categorias (amor e romance, amizade, luto, gratidão, entre outras)
- **Detalhes:** ao clicar em uma flor, veja sua história e sugestões de combinações
- **Criação de buquê:** escolha até 4 flores, dê um nome e escreva uma mensagem;
  ao salvar, o sistema gera um **QR Code** com os dados do buquê
- **Histórico:** lista dos buquês criados, com opção de excluir

## Tecnologias
- **Front-end:** HTML, CSS e JavaScript
- **Back-end:** Python + Flask
- **Banco de dados:** MySQL
- **Bibliotecas:** mysql-connector-python, qrcode

## Estrutura do projeto
```text
projeto/
├── app.py                # servidor Flask e rotas
├── templates/            # páginas HTML (index, dicionario, criacao, historico)
└── static/
    ├── js/flores.js      # dados das flores e lógica das páginas
    └── imagens/flores/   # imagens das flores
```

## Como rodar

### Pré-requisitos
- Python 3.x
- MySQL instalado e em execução

### Passo a passo
1. Clone o repositório:
   ```bash
   git clone https://github.com/Henfercam/Projeto-Final-BD.git
   cd Projeto-Final-BD
   ```
2. Instale as dependências:
   ```bash
   pip install -r requirements.txt
   ```
3. Crie o banco de dados:
   ```bash
   mysql -u root -p < schema.sql
   ```
4. Defina a senha do MySQL como variável de ambiente
   (opcionais: `DB_HOST`, `DB_USER`, `DB_NAME`):
   - Windows (PowerShell): `$env:DB_PASSWORD="sua_senha"`
   - Linux/Mac: `export DB_PASSWORD="sua_senha"`
5. Execute a aplicação:
   ```bash
   cd projeto
   python app.py
   ```
6. Acesse no navegador: http://localhost:5000

## Banco de dados
Banco `linguagem_flores`, com a tabela `buques`:

| Coluna       | Descrição                      |
|--------------|--------------------------------|
| id           | Identificador (chave primária) |
| nome         | Nome do buquê                  |
| mensagem     | Mensagem do buquê              |
| flor1–flor4  | Nomes das flores escolhidas    |
| data_criacao | Data e hora de criação         |

## Referências
- ROUX, Jessica. *Floriografia: a linguagem secreta das flores*.

## Autores
- Henrique Fernandes — [@Henfercam](https://github.com/Henfercam)
- João Siqueira — [@JOliveira14](https://github.com/JOliveira14)
