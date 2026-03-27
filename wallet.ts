type TransactionType = 'ENTRADA' | 'SAIDA'

interface Transaction {
    id: number,
    description: string,
    amount: number,
    type: TransactionType,
    date: Date
};

class Wallet {
    private transactions: Transaction[] = []
    private nextId: number = 1
    public getBalance():number {
        return this.transactions.reduce((acc,i) => {
            if(i.type === 'ENTRADA'){
                return acc + i.amount;
            }
            else {
                return acc -i.amount;
            }
        }, 0);
    }
    public addTransaction(description:string, amount:number, type:TransactionType): void {
        if(amount <= 0) {
            throw new Error("O valor deve ser maior que zero");
        }
        if(type === 'SAIDA' && this.getBalance() < amount) {
            throw new Error("Saldo insuficiente");
        }
        const novaTransacao: Transaction = {
            id: this.nextId,
            description: description, 
            amount: amount,           
            type: type,               
            date: new Date()  
        }
        this.transactions.push(novaTransacao);
        this.nextId = this.nextId +=1
    }
    public getExpenses():Transaction[] {
        return this.transactions.filter(item => item.type === 'SAIDA')
    }
}



// ==========================================
// TESTES (A Hora da Verdade)
// ==========================================
const myWallet = new Wallet();
console.log("Depositando Salário de R$ 1000...");
myWallet.addTransaction("Salário", 1000, "ENTRADA");
console.log("Comprando um lanche de R$ 50...");
myWallet.addTransaction("Lanche", 50, "SAIDA");
console.log("Saldo Atual (Tem que ser 950):", myWallet.getBalance());
console.log("==== RELATÓRIO DE GASTOS ====");
console.log(myWallet.getExpenses()); // Aqui tem que aparecer SÓ o lanche
console.log("==== TESTE DE SEGURANÇA ====");
try {
  console.log("Tentando comprar um PS5 de R$ 5000...");
  myWallet.addTransaction("PS5", 5000, "SAIDA");
} catch (error: any) {
  // Se o seu 'throw new Error' funcionou, o código vai cair aqui e printar a mensagem que você escreveu!
  console.log("BLOQUEADO PELO SISTEMA:", error.message); 
}


