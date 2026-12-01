

export function calcularDesconto(preco,cupom ){ 
   if (preco <=0){
    throw new Error('Preço Invalido')
   }
   
   if (cupom === "PROMO10") {
    return preco * 0.9
   }

   return preco
}