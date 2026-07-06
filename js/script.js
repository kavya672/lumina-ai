// Reveal animation

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(
".feature-card,.logo-card,.metric,.solution-card,.platform-card,.price-card,.testimonial-card"
).forEach(el=>observer.observe(el));


// Navbar shadow on scroll

window.addEventListener("scroll",()=>{

    const navbar=document.querySelector(".navbar");

    if(window.scrollY>60){

        navbar.style.boxShadow="0 10px 40px rgba(0,0,0,.35)";

    }else{

        navbar.style.boxShadow="none";

    }

});
const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};