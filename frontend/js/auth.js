document.addEventListener("DOMContentLoaded",()=>{
 const form=document.querySelector("form[data-auth]"); if(!form)return;
 form.addEventListener("submit",async e=>{e.preventDefault();const msg=document.querySelector(".notice");msg.style.display="block";msg.textContent="Please wait…";
 try{const payload=Object.fromEntries(new FormData(form));const data=await API.request(`/auth/${form.dataset.auth}`,{method:"POST",body:JSON.stringify(payload)});if(data.token){API.saveSession(data);location.href="/dashboard.html"}else msg.textContent=data.message||"Check your email."}
 catch(err){msg.textContent=err.message}
 });
 const googleButton=document.getElementById("google-signin");
 if(googleButton) googleButton.addEventListener("click",()=>{document.querySelector(".notice").textContent="To enable Google sign-in, configure GOOGLE_CLIENT_ID and add the Google Identity Services button in this page. Email/password sign-in works now.";document.querySelector(".notice").style.display="block"});
});
