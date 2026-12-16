# Yucca: coletor temático de páginas da Web baseado em gênero e conteúdo

O Yucca é um coletor temático (*focused crawler*): a partir de um tópico de interesse, ele percorre a Web e devolve uma coleção de páginas relevantes a esse tópico. O tópico é descrito por dois conjuntos de termos:

- **termos de gênero**: o tipo ou estilo do texto desejado (ex.: artigo, notícia, receita);
- **termos de conteúdo**: o assunto ou tópico das páginas (ex.: aquecimento global, bolo de chocolate).

Este é o meu projeto de Monografia do curso de Ciência da Computação na Universidade Federal de Ouro Preto (UFOP), orientado pelo Prof. Dr. Guilherme Tavares de Assis. Ele reimplementa, com tecnologias atuais, a abordagem de coleta temática baseada em gênero e conteúdo e as melhorias propostas em trabalhos anteriores.

📄 **Monografia:** [Yucca: coletor temático de páginas da Web baseado em gênero e conteúdo](https://www.monografias.ufop.br/bitstream/35400000/7047/3/MONOGRAFIA_YuccaColetorTem%c3%a1tico.pdf)

## Como funciona

1. **Geração semiautomática de termos (opcional):** o usuário informa URLs ou PDFs sobre o tópico e o Yucca extrai deles sugestões de termos de gênero e conteúdo.
2. **Especificação do tópico:** o usuário escolhe os termos de gênero e conteúdo, entre os sugeridos ou digitando novos.
3. **Páginas-semente:** consultas a uma máquina de busca, montadas a partir dos termos, geram as páginas iniciais da coleta. O usuário também pode informar páginas-semente manualmente.
4. **Limite de similaridade:** é calculado automaticamente a partir das páginas-semente (K-Means, BIRCH, coeficiente de silhueta ou média aritmética) ou informado manualmente pelo usuário.
5. **Coleta:** as URLs ficam em uma fila de prioridade (*Frontier*). Para cada página visitada, o Yucca calcula a similaridade de cosseno entre o texto da página e os termos de gênero e de conteúdo, e entre a URL e os termos. Essas similaridades são combinadas por média ponderada. Páginas acima do limite são consideradas relevantes; a prioridade dos links encontrados é definida pelo *Link Context* (texto de âncora, título do link e URL).
6. **Resultado:** ao atingir o critério de parada (por exemplo, o número máximo de páginas visitadas), a coleção é exibida ordenada por similaridade e pode ser exportada em um `.zip` com arquivos XLSX, CSV e TXT.

Os pesos de gênero, conteúdo, URL e gênero/conteúdo, o número máximo de páginas-semente e de páginas visitadas e a heurística do limite de similaridade podem ser ajustados no botão **Configurar coleta**.

## Estrutura

| Pasta | Descrição |
| --- | --- |
| [`yucca-back`](yucca-back) | API em Python com [Flask](https://flask.palletsprojects.com/): geração de termos, coleta e exportação da coleção. |
| [`yucca-front`](yucca-front) | Interface em [React](https://react.dev/) com TypeScript. |

## Como executar

O back e o front rodam separadamente. Por padrão, a API fica em `http://127.0.0.1:5000` e a interface em `http://localhost:3000`.

### Back-end (`yucca-back`)

**Pré-requisitos:**

- **Python 3.10 a 3.12.** Versões mais novas (3.13+) não são compatíveis com as versões fixadas de `numpy` e `scipy`.
- **Poppler** (biblioteca C++) e um compilador, necessários para instalar o pacote `pdftotext`, usado na leitura de PDFs.

#### 1. Dependências do sistema

**Ubuntu / Debian**

```bash
sudo apt install build-essential pkg-config python3-dev python3-venv libpoppler-cpp-dev
```

O Ubuntu 22.04 traz o Python 3.10 e o 24.04 traz o 3.12; ambos servem. Em versões mais novas, use o `uv` (veja o passo 2).

**Arch Linux** (e derivados, como Manjaro, EndeavourOS e CachyOS)

```bash
sudo pacman -S --needed base-devel pkgconf poppler uv
```

O Python do Arch costuma ser mais novo que o 3.12, então o ambiente virtual deve ser criado com o `uv` (passo 2).

**Fedora**

```bash
sudo dnf install gcc-c++ pkgconf-pkg-config poppler-cpp-devel python3.12 python3.12-devel
```

O Python padrão do Fedora também é mais novo que o 3.12; por isso o comando acima instala o `python3.12` lado a lado.

**Windows**

O pacote `pdftotext` não tem instalação simples pelo `pip` no Windows. Há dois caminhos:

- **WSL (recomendado):** instale o Ubuntu pelo WSL (`wsl --install -d Ubuntu` no PowerShell como administrador) e siga as instruções de **Ubuntu / Debian** dentro dele. O front pode rodar no próprio WSL ou no Windows; o endereço `http://127.0.0.1:5000` funciona nos dois.
- **Nativo, com Miniconda:** instale o [Miniconda](https://docs.conda.io/en/latest/miniconda.html) e as [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) (carga de trabalho "Desenvolvimento para desktop com C++"). Depois, no *Anaconda Prompt*:

  ```bat
  conda create -n yucca -c conda-forge python=3.12 poppler
  conda activate yucca
  ```

  Com o ambiente `yucca` ativo, pule a criação do ambiente virtual do passo 2 e vá direto para o `pip install -r requirements.txt`.

#### 2. Ambiente virtual e dependências Python

Com o Python 3.10 a 3.12 do sistema (Ubuntu 22.04/24.04):

```bash
cd yucca-back
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

No Fedora, troque `python3` por `python3.12` no comando `python3 -m venv .venv`.

Com o [`uv`](https://docs.astral.sh/uv/) (Arch ou qualquer sistema cujo Python seja mais novo que o 3.12). O `uv` baixa o Python 3.12 automaticamente:

```bash
cd yucca-back
uv venv --python 3.12 .venv
source .venv/bin/activate
uv pip install -r requirements.txt
```

No Windows sem WSL, ative um ambiente virtual com `.venv\Scripts\activate`, em vez de `source .venv/bin/activate`.

#### 3. Executar a API

Inicie a API **a partir da pasta `yucca-back`** (o arquivo de *stopwords* é lido em relação a ela), com o ambiente ativo:

```bash
flask --app app run -h 127.0.0.1 -p 5000
```

Para recarregar automaticamente ao alterar o código, use `flask --app app run --debug -h 127.0.0.1 -p 5000`.

### Front-end (`yucca-front`)

**Pré-requisitos:** Node.js 18 ou superior e npm.

| Sistema | Instalação do Node.js |
| --- | --- |
| Ubuntu / Debian | `sudo apt install nodejs npm` (se a versão do repositório for anterior à 18, use o [NodeSource](https://github.com/nodesource/distributions) ou o [nvm](https://github.com/nvm-sh/nvm)) |
| Arch Linux | `sudo pacman -S nodejs npm` |
| Fedora | `sudo dnf install nodejs npm` |
| Windows | `winget install OpenJS.NodeJS.LTS` ou o instalador em [nodejs.org](https://nodejs.org/) |

O endereço da API é definido em `yucca-front/.env`:

```env
REACT_APP_BASE_URL = http://127.0.0.1:5000/
PORT = 3000
```

Instale as dependências e inicie a interface:

```bash
cd yucca-front
npm install
npm start
```

A aplicação abre em `http://localhost:3000`. Para gerar a versão de produção, use `npm run build`; os arquivos ficam em `yucca-front/build`.

## Licença

Distribuído sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE).
