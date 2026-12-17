const Cake = {
    Applecake1: 'Applecake',
  Flavor: 'Apple',
  Icing: 'Brown Sugar'
};

const Cake2 = {
    Applecake2: 'Boerencake',
  Flavor: 'Butter',
  Icing: 'Vanilla'
};

const Cake3 = {
    Applecake3: 'Chocoladecake',
  Flavor: 'Chocolate',
  Icing: 'Chocolate'
};

const cakes = [Cake, Cake2, Cake3];

for (const cake of cakes) {
  console.log(cake);
};

let cake1 = new Cake(3, "bruin", "chocolade");

for (const property in cake1) {
  console.log(`${property}: ${cake1[property]}`);
}