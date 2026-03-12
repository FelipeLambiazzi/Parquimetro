# 🚗 Parquímetro Digital

Aplicação interativa desenvolvida com **HTML**, **CSS** e **JavaScript utilizando Programação Orientada a Objetos (POO)** para simular o funcionamento de um parquímetro.

O usuário informa um valor em reais, e o sistema calcula automaticamente:

- o **tempo de permanência**
- o **troco**, quando houver
- ou uma mensagem de **valor insuficiente**

---

## 📌 Sobre o projeto

Este projeto foi criado para praticar conceitos de:

- estruturação de páginas com **HTML**
- estilização com **CSS**
- lógica de programação com **JavaScript**
- uso de **classes, atributos, métodos e instância** em **POO**

A proposta simula um parquímetro digital com regras fixas de cobrança.

---

## 💰 Tabela de preços

- **R$ 1,00** → **30 minutos**
- **R$ 1,75** → **60 minutos**
- **R$ 3,00** → **120 minutos**

### Regra importante
O tempo máximo permitido é de **2 horas**.  
Se o usuário inserir um valor acima de **R$ 3,00**, o sistema mantém o tempo máximo de **120 minutos** e devolve o restante como **troco**.

---

## ✅ Funcionalidades implementadas

- Entrada de valor pelo usuário
- Cálculo automático do tempo de permanência
- Cálculo do troco
- Exibição de mensagem de valor insuficiente para valores abaixo de **R$ 1,00**
- Atualização visual do display de tempo
- Botão para calcular
- Botão para limpar os dados da tela
- Interface estilizada e responsiva
- Lógica desenvolvida com **Programação Orientada a Objetos**

---

## 🧠 Conceitos de POO aplicados

Neste projeto foram utilizados os seguintes conceitos:

### Classe
Foi criada a classe `Parquimetro` para representar o comportamento do sistema.

### Atributos
A classe armazena informações como:

- `valor`
- `tempo`
- `troco`
- `mensagem`

### Métodos
Foram utilizados métodos para:

- calcular o tempo com base no valor informado
- atualizar os dados do objeto

### Instância
Foi criada uma instância da classe para utilizar o parquímetro na interface.

---

## 🛠️ Tecnologias utilizadas

- **HTML5**
- **CSS3**
- **JavaScript**

---

## 📂 Estrutura do projeto

```bash
.
├── index.html
├── styles.css
└── scripts.js
