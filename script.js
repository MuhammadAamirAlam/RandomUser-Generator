const userImage = document.querySelector(".user-image");
const userName = document.querySelector(".user-name");
const userEmail = document.querySelector(".user-email");
const userCountry = document.querySelector(".user-country");
const btn = document.querySelector(".btn");

btn.addEventListener("click", () => {
  fetch("https://randomuser.me/api/")
    .then((response) => response.json())
    .then((data) => {
      const image = data.results[0].picture.large;
      const name = `${data.results[0].name.title} ${data.results[0].name.first} ${data.results[0].name.last}`;
      const email = data.results[0].email;
      const country = data.results[0].location.country;

      // Update DOM
      userImage.src = image;
      userName.textContent = name;
      userEmail.textContent = email;
      userCountry.textContent = country;
    })
    .catch((error) => {
      console.log("Error", error);
    });
});
