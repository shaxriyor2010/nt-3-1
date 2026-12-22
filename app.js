//  const products = [
//   {
//     id: 1,
//     name: "iPhone 15 Pro",
//     category: "Smartphones",
//     price: 999,
//     stock: 15,
//   },
//   {
//     id: 2,
//     name: "Samsung Galaxy S24 Ultra",
//     category: "Smartphones",
//     price: 1199,
//     stock: 10,
//   },
//   { id: 3, name: "MacBook Air M3", category: "Laptops", price: 1099, stock: 8 },
//   { id: 4, name: "Dell XPS 15", category: "Laptops", price: 1499, stock: 5 },
//   {
//     id: 5,
//     name: "Sony WH-1000XM5",
//     category: "Headphones",
//     price: 399,
//     stock: 25,
//   },
//   {
//     id: 6,
//     name: "AirPods Pro 2",
//     category: "Headphones",
//     price: 249,
//     stock: 30,
//   },
//   { id: 7, name: "iPad Air", category: "Tablets", price: 599, stock: 12 },
//   {
//     id: 8,
//     name: "Apple Watch Series 9",
//     category: "Wearables",
//     price: 399,
//     stock: 18,
//   },
// ];

// let result = products.filter((product) =>{
//     if (product == category) {
//         return products.category
//     }
// })

// console.log(result);

// let res = products.filter((product) => {
//   //   products.concat("Discaunt:");

//   let chegirma = (product.price * 10) / 100;
//   let yakuniyTolov = price = chegirma;

//   // return products = (price / 10) * 0,1;
// });

// console.log(res);

// let newProds = products.map((prod) => {
//     return { ...prod, stock: prod.stock + 10, discaunt: prod.price * 0.9};
// });

// console.log(newProds);
// console.log(products);


// faqat juft idlarni chiqarsin 
// let newProds = products.find((prod) =>{
    
//     return { ...prod, id: prod.id % 2}
//     if (prod % 2 == 0) {
//         return id;
//     }
// })

// console.log(newProds);
// console.log(products);

//==========================================================================

// vazifa

// // 1
// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];

// const getGrade = (percent) => {
//   if (percent >= 85 && percent <= 100) return 5;
//   if (percent >= 70 && percent < 85) return 4;
//   if (percent >= 60 && percent < 70) return 3;
//   return 2;
// };

// const gradedStudents = students.map((student) => ({
//   ...student,
//   grade: getGrade(student.percent),
// }));

// const getNamesByGrade = (list, grade) =>
//   list.filter((student) => student.grade === grade).map((student) => student.name);

// // 2
// const animals = ["dog", "chicken", "cat", "dog", "chicken", "chicken", "rabbit"];

// const animalCounts = animals.reduce((acc, animal) => {
//   acc[animal] = (acc[animal] || 0) + 1;
//   return acc;
// }, {});

// // 3
// const nums3 = [1, 2, 3, 4, 5];
// const squares = nums3.map((n) => n * n);

// // 4
// const nums4 = [1, -4, 12, 0, -3, 29, -150];
// const positiveSum = nums4
//   .filter((n) => n > 0)
//   .reduce((sum, n) => sum + n, 0);

// // 5
// const fullName = "George Raymond Richard Martin";
// const initials = fullName
//   .split(" ")
//   .map((word) => word[0])
//   .join("");

// // 6
// const people = [
//   { name: "John", age: 13 },
//   { name: "Mark", age: 56 },
//   { name: "Rachel", age: 45 },
//   { name: "Nate", age: 67 },
//   { name: "Jeniffer", age: 65 },
// ];

// const sortedByAge = [...people].sort((a, b) => a.age - b.age);
// const ageDiff = sortedByAge[sortedByAge.length - 1].age - sortedByAge[0].age;

// // 7
// const nums7 = [1, 2, 3, 4, 5, 6, 7, 8];
// const evenNums = nums7.filter((n) => n % 2 === 0);
// const oddNums = nums7.filter((n) => n % 2 !== 0);

// // 8
// const nums8 = [1, 2, 2, 3, 4, 3, 5, 1];
// const uniqueNums = nums8.reduce((acc, item) => {
//   if (!acc.includes(item)) acc.push(item);
//   return acc;
// }, []);

// // 9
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

// const sortById = [...products].sort((a, b) => a.id - b.id);
// const sortByName = [...products].sort((a, b) => a.name.localeCompare(b.name));
// const sortByPrice = [...products].sort((a, b) => a.price - b.price);
// const sortByRating = [...products].sort((a, b) => a.rating - b.rating);
// const sortByDiscount = [...products].sort((a, b) => a.discount - b.discount);

// // 10
// const topRatedProduct = [...products].sort((a, b) => b.rating - a.rating)[0];

// // 11
// const cheapestProduct = [...products].sort((a, b) => a.price - b.price)[0];

// // 12
// const totalProductsPrice = products.reduce((sum, p) => sum + p.price, 0);

// // 13
// const productNames = products.map((p) => p.name);

// // 14
// const productId5Name = products.find((p) => p.id === 5)?.name;

// // 15
// const filteredProducts = products.filter((p) => p.id !== 4);

// // 17
// const mixedValues = [false, 1, 10, "", null, "abdulaziz", 1.13, 0];

// const getTruthyFalsy = (arr) => ({
//   truthy: arr.filter(Boolean),
//   falsy: arr.filter((item) => !Boolean(item)),
// });

// // 18
// const sentence18 = "Men Abdulaziz Programmerman";
// const wordLengths = sentence18.split(" ").map((word) => word.length);

// // 19
// const sentence19 = "Men Abdulaziz Programmerman";
// const hasSpace = sentence19.split("").some((ch) => ch === " ");

// // 20
// const obj20 = { a: 2, b: 5, c: 7 };
// const joinedEntries = Object.entries(obj20).map((entry) => entry.join(""));

// // 21
// const digitSum = (n) => {
//   const num = Math.abs(n);
//   if (num === 0) return 0;
//   return (num % 10) + digitSum(Math.floor(num / 10));
// };

// // 22
// const pupils = [
//   { name: "Elbek", protcent: 95 },
//   { name: "Zafar", protcent: 78 },
//   { name: "Aziz", protcent: 83 },
//   { name: "Jasur", protcent: 88 },
//   { name: "Bobur", protcent: 66 },
//   { name: "Kamron", protcent: 75 },
// ];

// const avgProtcent =
//   pupils.reduce((sum, pupil) => sum + pupil.protcent, 0) / pupils.length;

// // 23
// const pupilsWithGrade = pupils.map((pupil) => {
//   let grade = 2;
//   if (pupil.protcent >= 90 && pupil.protcent <= 100) grade = 5;
//   else if (pupil.protcent >= 80 && pupil.protcent < 90) grade = 4;
//   else if (pupil.protcent >= 70 && pupil.protcent < 80) grade = 3;
//   return { ...pupil, grade };
// });

// // 24
// const pupilsWithPassed = pupils.map((pupil) => ({
//   ...pupil,
//   isPassed: pupil.protcent > 70,
// }));

// // 25
// const passStats = pupils.reduce(
//   (acc, pupil) => {
//     if (pupil.protcent > 70) acc.passed += 1;
//     else acc.failed += 1;
//     return acc;
//   },
//   { passed: 0, failed: 0 }
// );










