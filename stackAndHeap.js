// Stack → Primitive data, copy of value
// Heap → Objects, copy of reference

let a = 10;          // Stored in stack
let b = a;         // Copy of value, stored in stack    
b = 20;            // a remains 10

console.log(a); // Output: 10
console.log(b); // Output: 20   

let obj1 = { name: "Alice" }; // Stored in heap, reference in stack
let obj2 = obj1; // Copy of reference, both point to same object in heap
obj2.name = "Bob"; // Modifies the object in heap           
console.log(obj1.name); // Output: "Bob"
console.log(obj2.name); // Output: "Bob"

