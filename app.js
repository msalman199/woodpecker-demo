// Sample Node.js application for Woodpecker CI demonstration
console.log("Hello from Woodpecker CI Pipeline!");
console.log("Application started successfully");

// Simple function for testing
function add(a, b) {
    return a + b;
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { add };
}

console.log("Sample calculation: 2 + 3 =", add(2, 3));
