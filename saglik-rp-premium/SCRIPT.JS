document.getElementById("form").addEventListener("submit", function(e){
e.preventDefault();

fetch("YOUR_DISCORD_WEBHOOK", {
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
content:"🚑 Yeni Sağlık RP Başvurusu Geldi!"
})
});

alert("Başvuru Gönderildi!");
this.reset();
});