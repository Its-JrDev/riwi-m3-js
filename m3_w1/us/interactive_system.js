// Simple interactive system using browser prompts

console.log('Welcome to the Registry System');
console.log('\n---- REGISTRY SYSTEM ----');

// Ask for user's name
const name = prompt('Enter your name:');

// Validate name (must be a valid string with letters only)
if (!name || !/^[a-zA-Z]+$/.test(name)) {
    console.error("Error: Name must be a valid string with letters only.");
} else {

    // Ask for user's age
    const ageInput = prompt('Enter your age:');
    const age = Number(ageInput);

    // Validate age input
    if (!ageInput || isNaN(age) || age <= 0) {
        console.error("Error: Please enter a valid age in numbers.");
    } else {

        // Age conditions
        if (age < 12) {
            alert(`Hello ${name}, you are under 12. Keep learning step by step and have fun!`);
        } else if (age < 18) {
            alert(`Hello ${name}, you are under 18. Keep learning and enjoying coding!`);
        } else {
            alert(`Hello ${name}, you are an adult. Get ready for great opportunities in the world of programming!`);
        }
    }
}