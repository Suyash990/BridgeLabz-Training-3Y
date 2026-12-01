const posts=document.getElementById("posts");
function createPost(featured=false){let title=document.getElementById("title").value.trim()||"New Blog Post";let content=document.getElementById("content").value.trim()||"New post content.";let post=document.createElement("article");post.className="post"+(featured?" featured":"");post.innerHTML="<h2></h2><p></p>";post.querySelector("h2").textContent=title;post.querySelector("p").textContent=content;if(featured)posts.prepend(post);else posts.append(post);highlightKeywords(post)}
document.getElementById("add").addEventListener("click",()=>createPost());
document.getElementById("featured").addEventListener("click",()=>createPost(true));
document.getElementById("remove").addEventListener("click",()=>{if(posts.lastElementChild)posts.lastElementChild.remove()});
function highlightKeywords(post){let keywords=["featured","javascript","technology","learning"];post.querySelectorAll("h2,p").forEach(el=>{if(keywords.some(k=>el.textContent.toLowerCase().includes(k)))el.classList.add("keyword")})}
posts.querySelectorAll(".post").forEach(highlightKeywords);