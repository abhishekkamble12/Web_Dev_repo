setInterval(() => {
    const time =new Date();
    console.log(time.toLocaleTimeString());
    const div = document.getElementById("time");
    div.innerHTML=time.toLocaleTimeString();
}, 300);