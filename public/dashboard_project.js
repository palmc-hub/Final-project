const itemsContainer = document.getElementById("items-container");
const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");
const appMessage = document.getElementById("app-message");
const refreshButton = document.getElementById("refresh-button");
const itemForm = document.getElementById("item-form");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

function createItemCard(item) {
  const card = document.createElement("article");
  card.className = "item-card";

  const badge = document.createElement("span");
  badge.className = "category-badge";
  badge.textContent = item.category;

  const title = document.createElement("h3");
  title.textContent = item.name;

  const description = document.createElement("p");
  description.textContent = item.description;

  card.append(badge, title, description);
  return card;
}

function displayItems(items) {
  itemsContainer.innerHTML = "";

  if (!items.length) {
    itemsContainer.innerHTML = "<p>No items are available yet.</p>";
    return;
  }

  items.forEach((item) => {
    itemsContainer.appendChild(createItemCard(item));
  });
}

async function loadItems() {
  loadingMessage.hidden = false;
  errorMessage.hidden = true;
  refreshButton.disabled = true;

  try {
    const response = await fetch("/api/items");

    if (!response.ok) {
      throw new Error(`Unable to load items. Status: ${response.status}`);
    }

    const data = await response.json();
    appMessage.textContent = data.message;
    displayItems(data.items);
  } catch (error) {
    errorMessage.textContent =
      "The project items could not be loaded. Please refresh the page or try again later.";
    errorMessage.hidden = false;
    console.error(error);
  } finally {
    loadingMessage.hidden = true;
    refreshButton.disabled = false;
  }
}

async function addItem(event) {
  event.preventDefault();

  formMessage.textContent = "Submitting item...";
  formMessage.className = "status-message";
  submitButton.disabled = true;

  const formData = new FormData(itemForm);
  const newItem = {
    name: formData.get("name").trim(),
    category: formData.get("category").trim(),
    description: formData.get("description").trim()
  };

  try {
    const response = await fetch("/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newItem)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "The item could not be added.");
    }

    formMessage.textContent = data.message;
    formMessage.className = "status-message success-message";
    itemForm.reset();
    await loadItems();
  } catch (error) {
    formMessage.textContent = error.message;
    formMessage.className = "status-message error-message";
    console.error(error);
  } finally {
    submitButton.disabled = false;
  }
}

refreshButton.addEventListener("click", loadItems);
itemForm.addEventListener("submit", addItem);

loadItems();
