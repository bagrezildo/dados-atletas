class Atleta {
    constructor(nome, idade, peso, altura, notas){
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calcularCategoria(){
        if (this.idade >=9 && this.idade <= 11){
            return "Infantil"
        }
        if (this.idade >=12 && this.idade <= 13){
            return "Juvenil"
        }
        if (this.idade >=14 && this.idade <= 15){
            return "Intermediário"
        }
        if (this.idade >=16 && this.idade <= 30){
            return "Adulto"
        }
        return "Sem categoria"
    }

    calcularIMC(){
        return this.peso / (this.altura*this.altura)
    }

    calculaMediaValida(){
        let maior = this.notas[0];
        let menor = this.notas[0];

        for(let j = 0; j < this.notas.length; j++){
            if(this.notas[j] > maior){
                maior = this.notas[j];
            }
            if (this.notas[j] < menor){
                menor =  this.notas[j];
            }
        }

        let soma = 0;
        this.notas.forEach(function(nota){
            soma = soma + nota;
        });
        soma = soma - maior - menor;
        return soma / (this.notas.length-2);
    }

    obtemNomeAtleta(){
        return this.nome
    }

    obtemIdadeAtleta(){
        return this.idade
    }

    obtemPesoAtleta(){
        return this.peso
    }

    obtemAlturaAtleta(){
        return this.altura
    }

    obtemNotasAtleta(){
        return this.notas
    }

    obtemCategoria(){
        return this.calcularCategoria()
    }

    obtemIMC(){
        return this.calcularIMC()
    }

    obtemMediaValida(){
        return this.calculaMediaValida()
    }
}

const atleta = new Atleta(
    "Cesar Abascal",
    30,
    80,
    1.70,
    [10, 9.34, 8.42, 10, 7.88]
)

console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Altura: ${atleta.obtemAlturaAtleta()}`); // Altura não tinha método "obtem" na especificação, acessei direto
console.log(`Notas: ${atleta.obtemNotasAtleta()}`);
console.log(`Categoria: ${atleta.obtemCategoria()}`);
console.log(`IMC: ${atleta.obtemIMC()}`);
console.log(`Média válida: ${atleta.obtemMediaValida()}`);