let array = ["junk", "crew", "tools", "error", "fuel", "noise",
 "food", "broken panel", "water", "trash", "supplies",
 "oxygen", "spare parts", "debris", "lab equipment"];

// remove "junk"
array.shift();

// remove "error"
array.splice(2, 1);

// remove "noise"
array.splice(3, 1);

// remove "broken panel"
array.splice(4, 1);

// remove "trash"
array.splice(5, 1);

// remove "debris"
array.splice(7, 1);

// final order fix (move supplies & oxygen to end)
array.splice(5, 2); 
array.push("supplies", "oxygen");

console.log(array);
