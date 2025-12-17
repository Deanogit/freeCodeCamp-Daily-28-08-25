// function getLaptopCost(laptops, budget) {
//   // console.log(laptops, budget);
//   const setter = new Set();
//   // let counter = laptops[0];
//   // return 0 if budget < laptops
//   for (let i = 0; i < laptops.length; i++) {
//     // console.log(laptops[i])
//     setter.add(laptops[i]);
//     // counter =
//     // if (budget < laptops[i]) {
//     //   console.log("Out of budget")
//     // }
//   }
//   // console.log(setter);
//   const arr = Array.from(setter);
//   // console.log(arr);
//   const filtered = arr.filter((x) => x <= budget);
//   // console.log(filtered);
//   const desc = filtered.sort((a, b) => b - a);
//   // console.log(desc);
//   if (desc.length === 0) {
//     return 0;
//   } else if (desc.length >= 2) {
//     return desc[1];
//   } else {
//     return desc[0];
//   }

//   // return laptops;
// }

// getLaptopCost([1500, 2000, 1800, 1400], 1900) // should return 1800
// //Failed: 2.
// getLaptopCost([1500, 2000, 2000, 1800, 1400], 1900) // should return 1800
// // Passed: 3.
// getLaptopCost([2099, 1599, 1899, 1499], 2200) // should return 1899
// // Passed: 4.
// getLaptopCost([2099, 1599, 1899, 1499], 1000) // should return 0
// // Failed: 5.
// getLaptopCost([1200, 1500, 1600, 1800, 1400, 2000], 1450) // should return 1400

function getLaptopCost(laptops, budget) {
  const setter = new Set();
  laptops.forEach((x) => setter.add(x));
  //console.log(setter)
  const arr = Array.from(setter);
  // console.log(arr)
  const desc = arr.sort((a, b) => b - a);
  // console.log(desc)

  if (desc.length >= 2 && desc[1] <= budget) {
    return desc[1];
  }

  const inBudget = desc.filter((x) => x <= budget);
  return inBudget.length > 0 ? inBudget[0] : 0;

  // if (desc[1] <= budget) {
  //   return desc[1]
  // } else {
  //   const inBudget = desc.filter((x) => budget >= x)
  //   console.log(inBudget)
  // }
}
