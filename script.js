document.addEventListener("DOMContentLoaded", () => {
  // Handle name entry page
  const nameForm = document.getElementById("nameForm");
  const nameInput = document.getElementById("username");

  if (nameForm && nameInput) {
    nameForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = nameInput.value.trim();

      if (!name) {
        alert("Please enter your name before continuing.");
        return;
      }

      localStorage.setItem("userName", name);
      window.location.href = "details.html";
    });
  }

  // Show name on other pages
  const userName = localStorage.getItem("userName") || "Guest";

  const greetingEl = document.querySelector(".user-greeting");
  if (greetingEl) {
    greetingEl.innerHTML = `Hello, <span style="color:#007BFF; font-weight:bold;">${userName}</span>`;
  }

  const navNameEl = document.querySelector(".user-name");
  if (navNameEl) {
    navNameEl.textContent = userName;
  }

  const settingsNameEl = document.querySelector(".settings-card p:nth-child(1)");
  if (settingsNameEl) {
    settingsNameEl.innerHTML = `<strong>Name:</strong> ${userName}`;
  }
});


document.addEventListener("DOMContentLoaded", () => {
  // DETAILS PAGE LOGIC
  const detailsForm = document.querySelector(".details-form");

  if (detailsForm) {
    detailsForm.addEventListener("submit", function (e) {
      if (!detailsForm.checkValidity()) {
        // Let browser show its built-in validation
        return;
      }

      e.preventDefault(); // Safe to prevent now

      // Gender
      const genderInput = document.querySelector('input[name="sex"]:checked');
      const gender = genderInput ? genderInput.value : "";

      // Height
      const feetInput = document.getElementById("feet");
      const inchInput = document.getElementById("inches");
      const feet = feetInput?.value.trim();
      const inches = inchInput?.value.trim();

      // Weight
      const weightInput = document.getElementById("weight");
      const weight = weightInput?.value.trim();
      const unit = document.getElementById("unitToggle")?.textContent.trim(); // kg or lbs

      // DOB
      const dobInput = document.getElementById("dob");
      const dob = dobInput?.value.trim();

      // Save to localStorage
      localStorage.setItem("userGender", gender);
      localStorage.setItem("userHeight", `${feet}ft ${inches}in`);
      localStorage.setItem("userWeight", `${weight}${unit}`);
      localStorage.setItem("userDOB", dob);

      // Redirect
      window.location.href = "index.html";
    });
  }

  // SETTINGS PAGE DISPLAY
  const settingsCard = document.querySelector(".settings-card");
  if (settingsCard) {
    const name = localStorage.getItem("userName") || "Guest";
    const gender = localStorage.getItem("userGender") || "Not set";
    const height = localStorage.getItem("userHeight") || "Not set";
    const weight = localStorage.getItem("userWeight") || "Not set";
    const dob = localStorage.getItem("userDOB") || "Not set";

    settingsCard.innerHTML = `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Gender:</strong> ${gender}</p>
      <p><strong>Height:</strong> ${height}</p>
      <p><strong>Weight:</strong> ${weight}</p>
      <p><strong>Date of Birth:</strong> ${dob}</p>
      <button class="edit-button">Edit</button>
    `;
  }
});


//GOAL PAGE ------------------------------------------------------------------------->
document.addEventListener("DOMContentLoaded", () => {
  // GOAL PAGE LOGIC
  const goalBoxes = document.querySelectorAll(".goal-box");

  goalBoxes.forEach(box => {
    const input = box.querySelector("input[type='number']");
    const button = box.querySelector(".set-button");

    if (input && button) {
      // Load saved value into input on page load
      if (box.querySelector(".calorie-goal")) {
        const saved = localStorage.getItem("goalCalories");
        if (saved) input.value = saved;
      } else if (box.querySelector(".water-goal")) {
        const saved = localStorage.getItem("goalWater");
        if (saved) input.value = saved;
      } else if (box.querySelector(".study-goal")) {
        const saved = localStorage.getItem("goalStudy");
        if (saved) input.value = saved;
      } else if (box.querySelector(".exercise-goal")) {
        const saved = localStorage.getItem("goalExercise");
        if (saved) input.value = saved;
      }

      // Save new value on button click
      button.addEventListener("click", () => {
        const value = input.value.trim();
        if (!value) {
          alert("Please enter a value before setting your goal.");
          return;
        }

        if (box.querySelector(".calorie-goal")) {
          localStorage.setItem("goalCalories", value);
        } else if (box.querySelector(".water-goal")) {
          localStorage.setItem("goalWater", value);
        } else if (box.querySelector(".study-goal")) {
          localStorage.setItem("goalStudy", value);
        } else if (box.querySelector(".exercise-goal")) {
          localStorage.setItem("goalExercise", value);
        }

        alert("Goal saved successfully!");
      });
    }
  });
});



//INDEX PAGE --------------------------------------------------------------------------->
document.addEventListener("DOMContentLoaded", () => {
  // INDEX PAGE GOAL DISPLAY
  const goalCalories = localStorage.getItem("goalCalories");
  const goalWater = localStorage.getItem("goalWater");
  const goalStudy = localStorage.getItem("goalStudy");
  const goalExercise = localStorage.getItem("goalExercise");

  const goalCaloriesEl = document.getElementById("goalCaloriesDisplay");
  if (goalCaloriesEl && goalCalories) {
    goalCaloriesEl.textContent = `Goal: ${goalCalories} cal`;
  }

  const goalWaterEl = document.getElementById("goalWaterDisplay");
  if (goalWaterEl && goalWater) {
    goalWaterEl.textContent = `Goal: ${goalWater} Ltr`;
  }

  const goalStudyEl = document.getElementById("goalStudyDisplay");
  if (goalStudyEl && goalStudy) {
    goalStudyEl.textContent = `Goal: ${goalStudy} hrs`;
  }

  const goalExerciseEl = document.getElementById("goalExerciseDisplay");
  if (goalExerciseEl && goalExercise) {
    goalExerciseEl.textContent = `Goal: ${goalExercise} cal`;
  }

  function getTotalCaloriesFromFoodLogs() {
  const mealKeys = [
    "foodLogBreakfast",
    "foodLogLunch",
    "foodLogDinner",
    "foodLogSnack"
  ];

  let totalCalories = 0;

  mealKeys.forEach(key => {
    const logs = JSON.parse(localStorage.getItem(key)) || [];
    logs.forEach(entry => {
      const cal = parseInt(entry.calories);
      if (!isNaN(cal)) totalCalories += cal;
    });
  });

  return totalCalories;
}

// Inject total food calories into index page
const foodCaloriesEl = document.querySelector(".calories-breakdown .cal-item:nth-child(2) span");
if (foodCaloriesEl) {
  const totalCalories = getTotalCaloriesFromFoodLogs();
  foodCaloriesEl.textContent = `Food: ${totalCalories} cal`;
}

});


//FOOD PAGE ------------------------------------------->
document.addEventListener("DOMContentLoaded", () => {
  // FOOD PAGE INPUT ROW HANDLER
  const inputContainer = document.getElementById("foodInputRowContainer");
  const addButtons = document.querySelectorAll(".add-button");

  addButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Clear any existing input row
      inputContainer.innerHTML = "";

      // Create input row
      const inputRow = document.createElement("div");
      inputRow.className = "food-input-row";
      inputRow.innerHTML = `
        <input type="text" placeholder="Food title" class="food-input" />
        <input type="text" placeholder="Quantity" class="food-input" />
        <input type="number" placeholder="Calories" class="food-input" />
        <button class="add-food-button">Add</button>
        <button class="delete-food-button">✖</button>
      `;

      inputContainer.appendChild(inputRow);

      // Handle Add button
      const addButton = inputRow.querySelector(".add-food-button");
      addButton.addEventListener("click", () => {
        const inputs = inputRow.querySelectorAll(".food-input");
        const title = inputs[0].value.trim();
        const quantity = inputs[1].value.trim();
        const calories = inputs[2].value.trim();

        if (!title || !quantity || !calories) {
          alert("Please fill all fields before adding.");
          return;
        }

        console.log("Food added:", { title, quantity, calories });

        inputContainer.innerHTML = "";
      });

      // Handle Delete button
      const deleteButton = inputRow.querySelector(".delete-food-button");
      deleteButton.addEventListener("click", () => {
        inputContainer.innerHTML = "";
      });
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const inputContainer = document.getElementById("foodInputRowContainer");
  const addButtons = document.querySelectorAll(".add-button");

  const mealKeys = {
    Breakfast: "foodLogBreakfast",
    Lunch: "foodLogLunch",
    Dinner: "foodLogDinner",
    Snack: "foodLogSnack"
  };

  // Load saved logs on page load
  Object.entries(mealKeys).forEach(([meal, key]) => {
    const logContainer = document.querySelector(`.${key.toLowerCase()}`);
    const savedLogs = JSON.parse(localStorage.getItem(key)) || [];

    savedLogs.forEach(entry => {
      const logEntry = document.createElement("div");
      logEntry.className = "food-log-entry";
      logEntry.innerHTML = `
        <hr />
        <p><strong>${entry.title}</strong> — ${entry.quantity} — ${entry.calories} cal</p>
      `;
      logContainer.appendChild(logEntry);
    });
  });

  // Handle add button click
  addButtons.forEach(button => {
    button.addEventListener("click", () => {
      inputContainer.innerHTML = "";

      const section = button.closest(".food-box");
      const mealName = section.querySelector("h3").textContent;
      const storageKey = mealKeys[mealName];
      const logContainer = document.querySelector(`.${storageKey.toLowerCase()}`);

      const inputRow = document.createElement("div");
      inputRow.className = "food-input-row";
      inputRow.innerHTML = `
        <input type="text" placeholder="Food" class="food-input" />
        <input type="text" placeholder="Quantity" class="food-input" />
        <input type="number" placeholder="Calories" class="food-input" />
        <button class="add-food-button">Add</button>
        <button class="delete-food-button">✖</button>
      `;
      inputContainer.appendChild(inputRow);

      const addBtn = inputRow.querySelector(".add-food-button");
      const delBtn = inputRow.querySelector(".delete-food-button");

      addBtn.addEventListener("click", () => {
        const inputs = inputRow.querySelectorAll(".food-input");
        const title = inputs[0].value.trim();
        const quantity = inputs[1].value.trim();
        const calories = inputs[2].value.trim();

        if (!title || !quantity || !calories) {
          alert("Please fill all fields before adding.");
          return;
        }

        const entry = { title, quantity, calories };

        //Save to localStorage
        const existingLogs = JSON.parse(localStorage.getItem(storageKey)) || [];
        existingLogs.push(entry);
        localStorage.setItem(storageKey, JSON.stringify(existingLogs));

        // Add to UI
        const logEntry = document.createElement("div");
        logEntry.className = "food-log-entry";
        logEntry.innerHTML = `
          <hr />
          <p><strong>${title}</strong> — ${quantity} — ${calories} cal</p>
        `;
        logContainer.appendChild(logEntry);

        inputContainer.innerHTML = "";
      });

      delBtn.addEventListener("click", () => {
        inputContainer.innerHTML = "";
      });
    });
  });
});


//EXERCISE PAGE ----------------------------------------->
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("exerciseOverlay");
  const select = document.getElementById("exerciseSelect");
  const inputs = overlay.querySelectorAll(".exercise-input");
  const addBtn = overlay.querySelector(".add-exercise-button");
  const delBtn = overlay.querySelector(".delete-exercise-button");

  const sectionMap = {
    Shoulder: ["Front delt","Lateral delt","Rear delt","Traps"],
    Back: ["Lats","Rhomboids","Traps","Rear delt","Lower Back"],
    Chest: ["Bench Press", "Chest Fly", "Push-up"],
    Arms: ["Bicep Curl", "Tricep Dip", "Hammer Curl"],
    Legs: ["Squat", "Lunge", "Leg Press"],
    Abs: ["Crunch", "Plank", "Leg Raise"]
  };

  let currentSection = null;

  document.querySelectorAll(".add-icon").forEach(button => {
    button.addEventListener("click", () => {
      const section = button.closest(".exercise-page-section");
      currentSection = section;

      const heading = section.querySelector("h3").textContent.trim();
      const options = sectionMap[heading] || [];

      select.innerHTML = options.map(opt => `<option value="${opt}">${opt}</option>`).join("");
      overlay.classList.remove("hidden");
    });
  });

  addBtn.addEventListener("click", () => {
  const selectedExercise = select.value;
  const name = inputs[1].value.trim();
  const weight = parseFloat(inputs[2].value.trim());
  const reps = parseInt(inputs[3].value.trim());
  const sets = parseInt(inputs[4].value.trim());

  if (!selectedExercise || !name || isNaN(weight) || isNaN(reps) || isNaN(sets)) {
    alert("Please fill all fields correctly.");
    return;
  }

  const volume = weight * reps * sets;
  const calories = Math.round(volume * 0.1);

  const logEntry = document.createElement("div");
  logEntry.className = "exercise-log-entry";
  logEntry.innerHTML = `
    <p><strong>${selectedExercise}</strong> | ${name} | ${weight}kg | ${reps} reps | ${sets} sets | ${calories} kcal</p>
    <button class="delete-entry">✖</button>
  `;

  const deleteBtn = logEntry.querySelector(".delete-entry");
  deleteBtn.addEventListener("click", () => {
    logEntry.remove();
  });

  let logContainer = currentSection.querySelector(".exercise-log");
  if (!logContainer) {
    logContainer = document.createElement("div");
    logContainer.className = "exercise-log";
    currentSection.appendChild(logContainer);
  }

  logContainer.appendChild(logEntry);
  overlay.classList.add("hidden");
  inputs.forEach(input => input.value = "");
});


  delBtn.addEventListener("click", () => {
    overlay.classList.add("hidden");
    inputs.forEach(input => input.value = "");
  });
});






