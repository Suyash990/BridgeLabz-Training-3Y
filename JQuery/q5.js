const employees=[...document.querySelectorAll(".employee")];const departments=[...document.querySelectorAll(".department")];
employees.forEach(emp=>{
 emp.addEventListener("click",()=>{employees.forEach(e=>e.classList.remove("highlight"));emp.classList.add("highlight")});
 emp.addEventListener("mouseover",()=>{emp.title="Contact: "+emp.dataset.name.toLowerCase()+"@company.com"});
});
departments.forEach(dep=>{
 dep.addEventListener("click",e=>{if(e.target.tagName==="H2"){employees.forEach(emp=>emp.classList.toggle("highlight",emp.closest(".department")===dep))}});
 dep.addEventListener("dblclick",()=>{employees.forEach(emp=>emp.style.backgroundColor=emp.closest(".department")===dep?"#d7f5d7":"")});
 dep.querySelector(".collapse").addEventListener("click",()=>dep.classList.toggle("collapsed"));
});
document.getElementById("random").addEventListener("click",()=>{employees.forEach(e=>e.classList.remove("highlight"));employees[Math.floor(Math.random()*employees.length)].classList.add("highlight")});