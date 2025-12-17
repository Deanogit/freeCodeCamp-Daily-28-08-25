function getLaptopCost(laptops, budget) {
  console.log(laptops, budget);
  const setter = new Set();
  let counter = laptops[0];
  // return 0 if budget < laptops
  for (let i = 0; i < laptops.length; i++) {
    // console.log(laptops[i])
    setter.add(laptops[i]);
    // counter =
    // if (budget < laptops[i]) {
    //   console.log("Out of budget")
    // }
  }
  console.log(setter);
  const arr = Array.from(setter);
  console.log(arr);
  const filtered = arr.filter((x) => x <= budget);
  console.log(filtered);
  const desc = filtered.sort((a, b) => b - a);
  console.log(desc);
  if (desc.length === 0) {
    return 0;
  } else if (desc.length >= 2) {
    return desc[1];
  } else {
    return desc[0];
  }

  return laptops;
}
