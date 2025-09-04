# QR Code Generator - NestJS


<img src="./example/code-execute.png" alt="" width="800"/> 


<details open>
<summary><strong>🇧🇷 Descrição em Português</strong></summary>

Projeto simples para gerar QR Codes a partir de texto usando NestJS e a biblioteca `qrcode`.

---

## 🖼️ Exemplo

<img src="./example/example-qrcode-get.png" alt="" width="800"/> 


## 🚀 Tecnologias

- [NestJS](https://nestjs.com/) — Framework Node.js para backend.
- [QRCode](https://github.com/soldair/node-qrcode) — Biblioteca para geração de QR Code.
- TypeScript

---

## 🔧 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/Vidigal-code/nest-qrcode-generator-simple.git
cd nest-qrcode-generator-simple
````

2. Instale as dependências:

```bash
npm install
```

3. Execute o projeto:

```bash
npm run start:dev
```

O servidor ficará disponível em `http://localhost:3000`.

---

## 🎯 Endpoints

### GET `/qrcode`

Gera a imagem PNG do QR Code para o texto passado como query parameter `text`.

**Parâmetros:**

* `text` (string) — Texto para gerar o QR Code (obrigatório).

**Exemplo:**

```bash
curl "http://localhost:3000/qrcode?text=HelloWorld" --output qrcode.png
```

A imagem do QR Code será salva no arquivo `qrcode.png`.

<img src="./example/example-qrcode.png" alt="" width="250"/> 


---

## Estrutura do projeto

* `src/`

    * `qrcode/`

        * `qrcode.controller.ts` — Controller com endpoint GET para gerar QR Code.
        * `qrcode.service.ts` — Serviço que utiliza a biblioteca `qrcode`.
        * `qrcode.module.ts` — Módulo do NestJS que agrupa controller e serviço.
    * `app.module.ts` — Módulo raiz que importa o `QrcodeModule`.
    * `main.ts` — Arquivo principal para bootstrap do NestJS.

---

## 📄 Licença

Este projeto é público e de código aberto. Qualquer pessoa pode usar, modificar e distribuir livremente, desde que respeite os termos da licença MIT.

A licença MIT permite o uso comercial, distribuição, modificação, e uso privado sem restrições, garantindo total liberdade para você aproveitar e adaptar o projeto conforme sua necessidade.

---

## 👨‍💻 Autor

Vidigal-code

</details>

<details>
<summary><strong>🇬🇧 English Description</strong></summary>

A simple project to generate QR Codes from text using NestJS and the `qrcode` library.

---

## 🖼️ Example

<img src="./example/example-qrcode-get.png" alt="" width="800"/> 


## 🚀 Technologies

* [NestJS](https://nestjs.com/) — Node.js backend framework.
* [QRCode](https://github.com/soldair/node-qrcode) — Library for QR Code generation.
* TypeScript

---

## 🔧 Installation

1. Clone the repository:

```bash
git clone https://github.com/Vidigal-code/nest-qrcode-generator-simple.git
cd nest-qrcode-generator-simple
```

2. Install dependencies:

```bash
npm install
```

3. Run the project:

```bash
npm run start:dev
```

The server will be available at `http://localhost:3000`.

---

## 🎯 Endpoints

### GET `/qrcode`

Generates a PNG image of a QR Code for the text passed as the `text` query parameter.

**Parameters:**

* `text` (string) — Text to generate the QR Code (required).

**Example:**

```bash
curl "http://localhost:3000/qrcode?text=HelloWorld" --output qrcode.png
```

The QR Code image will be saved as `qrcode.png`.


<img src="./example/example-qrcode.png" alt="" width="250"/> 

---

## Project Structure

* `src/`

    * `qrcode/`

        * `qrcode.controller.ts` — Controller with GET endpoint to generate QR Code.
        * `qrcode.service.ts` — Service that uses the `qrcode` library.
        * `qrcode.module.ts` — NestJS module that groups controller and service.
    * `app.module.ts` — Root module importing the `QrcodeModule`.
    * `main.ts` — Main file to bootstrap NestJS.

---

## 📄 License

This project is public and open source. Anyone can use, modify, and distribute it freely as long as they respect the terms of the MIT license.

The MIT license allows commercial use, distribution, modification, and private use without restrictions, providing full freedom for you to enjoy and adapt the project as needed.

---

## 👨‍💻 Author

Vidigal-code

</details>
