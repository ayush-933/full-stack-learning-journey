let price=[250,645,300,900,50];
for(let i =0;i<price.length;i++){
    
    price[i]-=(price[i]/10);
}
    console.log(price);
price.splice(3);
console.log(price);