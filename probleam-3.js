function calculateAiCost(tokensUsed) {
  // Write your code here.

  if (typeof tokensUsed !== "number" || tokensUsed < 0) {
        return "Invalid";
    }
    if (tokensUsed <= 500) {
        return 0;
    }
    let extraTokens = tokensUsed - 500;
    let tokensCharge = Math.floor(extraTokens / 100);
    let totalCost = tokensCharge * 5;
    return totalCost;
}

console.log(calculateAiCost(300));
console.log(calculateAiCost(500));
console.log(calculateAiCost(650));
console.log(calculateAiCost(1000));
console.log(calculateAiCost(-10));
console.log(calculateAiCost("500"));