console.log("Testing");
let button = document.querySelector("button");
let img = document.querySelector(".main img");
let memeTitle = document.querySelector(".title");
let authorIs = document.querySelector(".autoredBy");

function getMeme() {
  fetch("https://meme-api.com/gimme/wholesomememes").then((res) => {
    res.json().then((data) => {
      const { author, title, url } = data;
      memeTitle.innerHTML = title;
      img.src = url;
      authorIs.innerHTML = `Author : ${author}`;
    });
  });
}
getMeme();
button.addEventListener("click", getMeme);
