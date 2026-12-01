const questions=document.querySelectorAll(".question");
questions.forEach(q=>{
 const answer=q.nextElementSibling;
 q.addEventListener("click",()=>answer.style.display=answer.style.display==="block"?"none":"block");
 q.addEventListener("dblclick",()=>document.querySelectorAll(".answer").forEach(a=>a.style.display="none"));
 q.addEventListener("mouseover",()=>q.style.color="royalblue");
 q.addEventListener("mouseout",()=>q.style.color="");
 const input=q.querySelector("input");
 if(input){
  input.addEventListener("focus",()=>q.classList.add("active"));
  input.addEventListener("blur",()=>q.classList.remove("active"));
 }
});