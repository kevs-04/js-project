const body = document.getElementsByTagName("body")[0];

function setColor(name) {
  body.style.backgroundColor = name;
}

function randomColor() {
  const green = Math.floor(Math.random() * 256);
  const red = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);

  const color = `rgb(${green} ${red} ${blue})`;
  document.body.style.backgroundColor = color;
}
