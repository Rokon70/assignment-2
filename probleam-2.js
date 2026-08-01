function isElevatorSafe(weights) {
  // Write your code here

  // Check if the input is an array
  if (!Array.isArray(weights)) {
    return "Invalid";
  }

  let totalWeight = 0;

  // Add all weights
  for (let i = 0; i < weights.length; i++) {
    totalWeight += weights[i];
  }

  // Check if total weight is safe
  if (totalWeight <= 400) {
    return true;
  } else {
    return false;
  }
}

console.log(isElevatorSafe([60, 75, 50]));
console.log(isElevatorSafe([60, 755, 50]));
console.log(isElevatorSafe([60, 1, 50]));
console.log(isElevatorSafe([400]));
console.log(isElevatorSafe([98, 39, 60, 75, 50, 99]));
