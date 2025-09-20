const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

let items = []; // The array we're performing CRUD on

function showArray() {
  console.log("\nCurrent Array:", items);
}

function addItem() {
  readline.question("Enter item to add: ", (item) => {
    items = [...items, item]; // Using array spread for clarity
    console.log(`Added: ${item}`);
    showArray();
    runMenu();
  });
}

function updateItem() {
  readline.question("Enter index to update: ", (indexStr) => {
    const index = parseInt(indexStr);
    if (index < 0 || index >= items.length || isNaN(index)) {
      console.log("Invalid index.");
      return runMenu();
    }
    readline.question("Enter new value: ", (newValue) => {
      items = items.map((item, i) => (i === index ? newValue : item));
      console.log(`Updated index ${index} to: ${newValue}`);
      showArray();
      runMenu();
    });
  });
}

function deleteItem() {
  readline.question("Enter index to delete: ", (indexStr) => {
    const index = parseInt(indexStr);
    if (index < 0 || index >= items.length || isNaN(index)) {
      console.log("Invalid index.");
      return runMenu();
    }
    const deleted = items[index];
    items = items.filter((_, i) => i !== index);
    console.log(`Deleted: ${deleted}`);
    showArray();
    runMenu();
  });
}

function listItems() {
  if (items.length === 0) {
    console.log("Array is empty.");
  } else {
    console.log("\nArray Contents:");
    items.forEach((item, index) => {
      console.log(`${index}: ${item}`);
    });
  }
  runMenu();
}

function runMenu() {
  readline.question(
    "\n🔧 Choose action:\n1. Add\n2. List\n3. Update\n4. Delete\n5. Exit\n> ",
    (choice) => {
      switch (choice.trim()) {
        case "1":
          addItem();
          break;
        case "2":
          listItems();
          break;
        case "3":
          updateItem();
          break;
        case "4":
          deleteItem();
          break;
        case "5":
          console.log("Exiting.");
          readline.close();
          break;
        default:
          console.log("Invalid choice.");
          runMenu();
      }
    }
  );
}

runMenu();