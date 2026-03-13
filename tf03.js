// Criação do objeto "user"
const user = {
    name: 'Caique',
    surname: 'Souza',
    pets: ['Cachorro'],
}

function saudar({ name, surname }) {
    console.log(`Olá, ${ name } ${ surname }`);
}

// Uso do objeto "user"
console.log(`${user.name} ${user.surname}`);

// Uso do array de dentro do objeto
console.log(`${user.name} tem os seguintes pets: ${user.pets.join(', ')}`);

// Uso de for in
console.log('Chaves do objeto: ');
for (const key in user) {
    console.log(key);
}

// Uso de for of
console.log('Itens do array pets');
for (const i of user.pets) {
    console.log(i);
}

// Comparação de dois tipos de referência
if (user !== saudar) {
    console.log('Estes dois tipos de referência não são iguais');
}


// Cópia dos itens por referência
const naoCopia = user.pets;
console.log(naoCopia);

// Spread operator
const pets = [...user.pets];
console.log(pets);

// JSON.stringify()
const dados = JSON.stringify(user);

console.log(dados);