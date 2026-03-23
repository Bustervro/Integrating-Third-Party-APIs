const breedSelect = document.getElementById("breedSelect");
const gallery = document.getElementById("gallery");
const statusText = document.getElementById("status");

// Load breeds on page load
fetch("https://dog.ceo/api/breeds/list/all")
  .then(res => res.json())
  .then(data => {
    const breeds = Object.keys(data.message);
    breeds.forEach(breed => {
      const option = document.createElement("option");
      option.value = breed;
      option.textContent = breed;
      breedSelect.appendChild(option);
    });
  });

// Get dogs by breed
function getDogs() {
  const breed = breedSelect.value;

  if (!breed) {
    statusText.textContent = "Please select a breed!";
    return;
  }

  statusText.textContent = "Loading...";
  gallery.innerHTML = "";

  fetch(`https://dog.ceo/api/breed/${breed}/images`)
    .then(res => res.json())
    .then(data => {
      const images = data.message.slice(0, 6);

      images.forEach(url => {
        const img = document.createElement("img");
        img.src = url;
        gallery.appendChild(img);
      });

      statusText.textContent = "";
    })
    .catch(() => {
      statusText.textContent = "Error loading images.";
    });
}

// Random dog
function getRandomDog() {
  statusText.textContent = "Loading...";
  gallery.innerHTML = "";

  fetch("https://dog.ceo/api/breeds/image/random")
    .then(res => res.json())
    .then(data => {
      const img = document.createElement("img");
      img.src = data.message;
      gallery.appendChild(img);
      statusText.textContent = "";
    })
    .catch(() => {
      statusText.textContent = "Error loading random dog.";
    });
}
