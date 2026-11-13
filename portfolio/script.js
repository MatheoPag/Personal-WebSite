const panel = document.getElementById("panel")
const open_btn = document.getElementById("menu_btn")
const footer = document.querySelector("footer");


if (!localStorage.getItem("theme"))  {
  localStorage.setItem("theme", "Dark")
}

function changeTheme() {
  let theme = localStorage.getItem("theme"); 
  if (theme == "Dark") {
    localStorage.setItem("theme", "Light")
  } else if (theme == "Light") {
    localStorage.setItem("theme", "Dark")
  }
  load_theme(localStorage.getItem("theme"))
}

function tooglePanel(){
    panel.classList.toggle("active");
}

document.addEventListener("click", (e) => {
  if (panel.classList.contains("active") 
      && !panel.contains(e.target) 
      && !open_btn.contains(e.target)) {
    panel.classList.remove("active");
  }
});

function load_theme(theme) {
  const btn = document.getElementById("themeBtn")
  const footer_logo = document.getElementById("footer_logo")
  const menu_btn = document.getElementById("menu_btn_img")

  if (theme === "Light") {
    document.querySelector('html').classList.remove("dark_theme")
    document.querySelector('html').classList.add("light_theme")
    btn.innerHTML = "<i class='fa-solid fa-moon'></i>"
    footer_logo.src = "/images/Logo/Logo_black_transparent_M.png"
    menu_btn.src = "./images/menu_bk.png"
  }
  else if (theme === "Dark") {
    document.querySelector('html').classList.remove("light_theme")
    document.querySelector('html').classList.add("dark_theme")
    btn.innerHTML = "<i class='fa-solid fa-sun'></i>"
    footer_logo.src = "/images/Logo/Logo_white_transparent_M.png"
    menu_btn.src = "./images/menu.png"
  }
}




fetch("/footer.html")
.then(response => response.text())
.then(data => { footer.innerHTML = data; })
.then(() => load_theme(localStorage.getItem("theme")))
