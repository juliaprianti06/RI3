class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf
    }

    get pegarCpf() {
        return this.#cpf
    }
    get maiusculoNome() {
        return this.nome.toUpperCase()
    }
    get minusculoNome() {
        return this.nome.toLowerCase()
    }
    get maiusculoEndereco() {
        return this.endereco.toString().toUpperCase()
    }
    get minusculoEndereco() {
        return this.endereco.toString().toLowerCase()
    }
    addTelefone(telefone) {
        this.telefones.add(telefone)
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numero = numero
    }
    get maiusculoEstado() {
        return this.estado.toUpperCase()
    }
    get minusculoEstado() {
        return this.estado.toLowerCase()
    }
    get maiusculoCidade() {
        return this.cidade.toUpperCase()
    }
    get minusculoCidade() {
        return this.cidade.toLowerCase()
    }
    get maiusculoRua() {
        return this.rua.toUpperCase()
    }
    get minusculoRua() {
        return this.rua.toLowerCase()
    }
    get Numero() {
        return this.numero
    }
    toString() {
        return `${this.rua}, ${this.numero} - ${this.cidade}/${this.estado}`
    }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()
        this.endereco = endereco
    }

    get pegarCnpj() {
        return this.#cnpj
    }
    get maiusculoRazaoSocial() {
        return this.razaoSocial.toUpperCase()
    }
    get minusculoRazaoSocial() {
        return this.razaoSocial.toLowerCase()
    }
    get maiusculoNome() {
        return this.nomeFantasia.toUpperCase()
    }
    get minusculoNome() {
        return this.nomeFantasia.toLowerCase()
    }
    addCliente(cliente) {
        this.clientes.add(cliente)
    }
    addTelefone(telefone) {
        this.telefones.add(telefone)
    }
    detalhe(){
        let descricao = `Razão Social: ${this.razaoSocial}\n`
        descricao += `Nome Fantasia: ${this.nomeFantasia}\n`
        descricao += `----------------------------------------------------------\n`

        this.clientes.forEach(cliente => {
            descricao += `Nome: ${cliente.nome}\n`
            descricao += `Estado: ${cliente.endereco.estado} Cidade: ${cliente.endereco.cidade} Rua: ${cliente.endereco.rua} Número: ${cliente.endereco.numero}\n`
            cliente.telefones.forEach(telefone => {
                descricao += `DDD: ${telefone.ddd}  Número: ${telefone.numero}\n`
            })
            descricao += `----------------------------------------------------------\n`
        })

        return descricao
    }
}


let endereco1 = new Endereco("SP", "São José dos Campos", "Av. dos Narcisos", "300")
let cliente1 = new Cliente("Julia Roberta", "12 988888", endereco1)
cliente1.addTelefone(new Telefone("12", "98884444"))
cliente1.addTelefone(new Telefone("12", "98885555"))

let endereco2 = new Endereco("SP", "Jacarei", "Av. dos Papagaios", "224")
let cliente2 = new Cliente("Célia Maria", "12 9777777", endereco2)
cliente2.addTelefone(new Telefone("12", "88666656"))
cliente2.addTelefone(new Telefone("12", "55556666"))

let endereco3 = new Endereco("SP", "Taubaté", "Rua das Violetas", "300")
let cliente3 = new Cliente("Marcos Paulo", "12 97711111", endereco3)
cliente3.addTelefone(new Telefone("12", "98887777"))
cliente3.addTelefone(new Telefone("12", "98886666"))

let endereco4 = new Endereco("SP", "Pindamonhangaba", "Av. das Rosas", "450")
let cliente4 = new Cliente("Fernanda Lima", "12 97622222", endereco4)
cliente4.addTelefone(new Telefone("12", "97778888"))
cliente4.addTelefone(new Telefone("12", "97779999"))

let endereco5 = new Endereco("SP", "Caçapava", "Rua dos Girassóis", "125")
let cliente5 = new Cliente("Carlos Eduardo", "12 97533333", endereco5)
cliente5.addTelefone(new Telefone("12", "97441111"))
cliente5.addTelefone(new Telefone("12", "97442222"))


let enderecoEmpresa = new Endereco("SP", "São Paulo", "Rua das Borboletas", "540")
let empresa = new Empresa("ABCD LTDA", "Mercado Online", "12345678", enderecoEmpresa)

empresa.addTelefone(new Telefone("11", "98333333"))
empresa.addTelefone(new Telefone("11", "98444444"))

empresa.addCliente(cliente1)
empresa.addCliente(cliente2)
empresa.addCliente(cliente3)
empresa.addCliente(cliente4)
empresa.addCliente(cliente5)

console.log(empresa.detalhe())
