document.getElementById("year") && (document.getElementById("year").textContent = new Date().getFullYear());
document.querySelector(".menu-toggle")?.addEventListener("click",()=>document.querySelector(".site-header").classList.toggle("menu-open"));
