function generateBadge(name, role) {
  return `Name: ${name}, Role: ${role.charAt(0).toUpperCase() + role.slice(1)}`;
}
generateBadge("Alice", "speaker");
// Output: "Name: Alice, Role: Speaker"
function calculateCost(attendees, costPerPerson) {
  let total = attendees * costPerPerson;

  if (attendees > 100) {
    total = total * 0.9;  // apply 10% discount
  }

  return total;
}
calculateCost(120, 25);
// Output: 2700
function validateEmail(email) {
  return email.includes("@") && email.includes(".");
}
validateEmail("test@example.com"); // true
validateEmail("bademail.com");      // false


// --- Tests for generateBadge ---
console.log(generateBadge("Bob", "attendee"));
console.log(generateBadge("Maria", "speaker"));

// --- Tests for calculateCost ---
console.log(calculateCost(80, 20));   // No discount
console.log(calculateCost(150, 30));  // With discount

// --- Tests for validateEmail ---
console.log(validateEmail("hello@gmail.com")); // true
console.log(validateEmail("invalidEmail"));    // false
