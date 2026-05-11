// 2. Massivdagi bir xil so’zlar sonini hosil qiluvchi obyekt
// yarating. (reduce)
// const animals = [
//   "dog",
//   "chicken",
//   "cat",
//   "dog",
//   "chicken",
//   "chicken",
//   "rabbit",
// ];

// let getSamename = animals.reduce((acc, cur) => {
//   if (acc[cur]) {
//     acc[cur] = acc[cur] + 1;
//   } else {
//     acc[cur] = 1;
//   }
//   return acc;
// }, {});
// console.log(getSamename);
// ============================================================================================================
// 12. Barcha products narxlari yig'indisi topilsin. (reduce)
// let products = [
//   {
//     id: 6,
//     name: "Smarthpone",
//     price: 12000,
//     rating: 4.5,
//     discount: 20,
//   },
//   {
//     id: 2,
//     name: "Acer",
//     price: 10000,
//     rating: 4.3,
//     discount: 10,
//   },
//   {
//     id: 1,
//     name: "Mac book",
//     price: 17000,
//     rating: 4.7,
//     discount: 40,
//   },
//   {
//     id: 4,
//     name: "HP",
//     price: 21000,
//     rating: 4.1,
//     discount: 30,
//   },
//   {
//     id: 5,
//     name: "Dell",
//     price: 35000,
//     rating: 4.9,
//     discount: 30,
//   },
// ];

// let countPRod = products.reduce((acc, cur) => {
//   acc += cur.price;
//   return acc;
// }, 0);
// console.log(countPRod);

// ============================================================================================================
// 25.pule ni potectini ortcha qiyamtini hisobla (reduce)
// const pupils = [
//   {
//     name: "Elbek",
//     protcent: 95,
//   },

//   {
//     name: "Aziz",
//     protcent: 83,
//   },
//   {
//     name: "Jasur",
//     protcent: 88,
//   },
//   {
//     name: "Bobur",
//     protcent: 66,
//   },
//   {
//     name: "Kamron",
//     protcent: 75,
//   },
// ];

// let getMidele = pupils.reduce((acc, cur) => {
//   acc = acc += cur.protcent / pupils.length;

//   return acc;
// }, 0);
// console.log(getMidele);
// ============================================================================================================
// 25. Necha kishi imtihondan o'tdi va necha kishi imtihonda o'ta
// olmadi shuni ham hisoblang. (reduce)
const pupils = [
  {
    name: "Elbek",
    protcent: 95,
  },

  {
    name: "Aziz",
    protcent: 83,
  },
  {
    name: "Jasur",
    protcent: 88,
  },
  {
    name: "Bobur",
    protcent: 66,
  },
  {
    name: "Kamron",
    protcent: 75,
  },
];

// let pasdFromexem = pupils.reduce(
//   (acc, cur) => {
//     if (cur.protcent >= 70) {
//       acc.paced += 1;
//     } else {
//       acc.faild += 1;
//     }

//     return acc;
//   },
//   {
//     paced: 0,
//     faild: 0,
//   },
// );

// console.log(pasdFromexem);
