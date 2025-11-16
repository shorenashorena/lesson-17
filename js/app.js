for (let i = 0; i <= 25; i++) {
  console.log(i);
}

let i = 0;

while (i <= 10) {
  console.log(i);
  i++;
}

let i2 = 0;

do {
  console.log(i2);
  i2++;
} while (i2 <= 15);


const numbers = [23, 44, 123, 234, 765, 1023, 2368];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !== 0) {
    console.log(numbers[i]);
  }
} 

for (let i = 0; i < products.length; i++) {
  const product = products[i];

  if (product.previousPrice !== null && product.previousPrice > product.price) {
    console.log(product.name);
  }
}



