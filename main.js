let main = document.querySelector(".main");
let acceptBtn = document.querySelector(".button.accept");
let refuseBtn = document.querySelector(".button.refuse");

if (!localStorage.getItem("userAcceptStatus")) {
  window.onload = () => {
    main.style.transform = "scale(1)";
    document.body.style.backgroundColor = "#3f3f3fb3";
  };
}

acceptBtn.onclick = () => {
  main.style.transform = "scale(0)";
  document.body.style.backgroundColor = "white";
  localStorage.setItem("userAcceptStatus", true);
};

refuseBtn.onclick = () => {
  main.style.transform = "scale(0)";
  document.body.style.backgroundColor = "white";
};
