const topics=document.getElementById("topics");let enabled=false;let message=document.getElementById("message");
function handleTopic(){message.textContent="Notification received for "+this.textContent}
function attach(){topics.querySelectorAll(".topic").forEach(t=>t.addEventListener("click",handleTopic))}
function detach(){topics.querySelectorAll(".topic").forEach(t=>t.removeEventListener("click",handleTopic))}
document.getElementById("subscribe").addEventListener("click",()=>{enabled=true;attach();topics.classList.add("subscribed");message.textContent="Subscribed. Notifications enabled."});
document.getElementById("unsubscribe").addEventListener("click",()=>{enabled=false;detach();topics.classList.remove("subscribed");message.textContent="Unsubscribed. Notifications disabled."});
document.getElementById("add").addEventListener("click",()=>{let name=prompt("Enter new subscription topic:");if(name){let topic=document.createElement("div");topic.className="topic";topic.textContent=name;topics.append(topic);if(enabled)topic.addEventListener("click",handleTopic);message.textContent="New topic added."}});
topics.addEventListener("click",e=>{if(e.target.classList.contains("topic"))message.textContent="Selected topic: "+e.target.textContent});