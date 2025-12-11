
# 🏃‍♂️ Dados dos Atletas

Projeto desenvolvido para o curso de certificação Jornada DEVstart Senai, focado em Lógica de Programação e Orientação a Objetos com JavaScript.

A aplicação consiste em uma classe `Atleta` responsável por gerenciar dados de competidores, calculando estatísticas vitais (IMC), categorização por idade e média de notas segundo regras específicas de competição.

## 📋 Funcionalidades

O sistema é capaz de receber nome, idade, peso, altura e um conjunto de notas de um atleta para processar as seguintes informações:

* **Cálculo de Categoria:** Classifica o atleta baseando-se na faixa etária (Infantil, Juvenil, Intermediário, Adulto).
* **Cálculo de IMC:** Retorna o Índice de Massa Corporal.
* **Média Válida:** Calcula a média de notas seguindo a metodologia de eliminar a maior e a menor nota recebida (comumente usado em ginástica artística e outros esportes subjetivos).

## 🛠️ Tecnologias Utilizadas

* **JavaScript (ES6+)**
* **Node.js** (para execução no console)

## 🧮 Regras de Negócio

### 1. Categorias por Idade

* **Infantil:** 9 a 11 anos
* **Juvenil:** 12 e 13 anos
* **Intermediário:** 14 e 15 anos
* **Adulto:** 16 a 30 anos
* **Sem categoria:** Demais idades

### 2. Média Válida

A média é calculada ordenando as notas, removendo a nota mais alta e a nota mais baixa, e tirando a média aritmética das notas restantes.

## 🚀 Como executar o projeto

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/bagrezildo/dados-atletas.git
   ```
2. Acesse a pasta do projeto pelo terminal:

   ```shell
   cd dados-atletas
   ```
3. Execute o script:

   ```shell
   node dados-atletas.js
   ```

## 💻 Exemplo de Uso

O arquivo principal instancia um objeto `Atleta` e exibe os resultados no console:Percorre a lista de atletas.

```javascript
const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);
```

## 📄 Exemplo de Saída

```shell
Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9.25333333
```

Desenvolvido para fins de estudo e certificação.
