const banners=[...document.querySelectorAll(".banner")];let current=0;let visible=true;let faded=false;
document.getElementById("hide").addEventListener("click",()=>banners[current].classList.add("hidden"));
document.getElementById("show").addEventListener("click",()=>banners.forEach(b=>b.classList.remove("hidden")));
document.getElementById("up").addEventListener("click",()=>{banners[current].classList.add("hidden");current=(current-1+banners.length)%banners.length;banners[current].classList.remove("hidden")});
document.getElementById("down").addEventListener("click",()=>{banners[current].classList.add("hidden");current=(current+1)%banners.length;banners[current].classList.remove("hidden")});
document.getElementById("fade").addEventListener("click",()=>{faded=!faded;banners[current].style.transition="opacity 0.5s";banners[current].style.opacity=faded?"0":"1";setTimeout(()=>{if(faded)banners[current].classList.add("hidden");else banners[current].classList.remove("hidden")},500)});
setInterval(()=>{banners.forEach(b=>b.classList.add("hidden"));current=(current+1)%banners.length;banners[current].classList.remove("hidden");banners[current].style.opacity="1"},5000);