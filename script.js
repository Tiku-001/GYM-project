// Animated Counter

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / 100;

        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});


// Contact Form Validation

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.querySelector(
        'input[type="text"]'
    ).value.trim();

    const email = document.querySelector(
        'input[type="email"]'
    ).value.trim();

    const phone = document.querySelector(
        'input[type="tel"]'
    ).value.trim();

    if(name === "" || email === "" || phone === ""){
        alert("Please fill all required fields.");
        return;
    }

    alert("Message Sent Successfully!");

    form.reset();
});


// Scroll Reveal Animation

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){
            section.classList.add("show");
        }

    });

});

function calculateBMI(){

    let weight =
        document.getElementById("weight").value;

    let height =
        document.getElementById("height").value / 100;

    let bmi =
        (weight / (height * height)).toFixed(1);

    document.getElementById("result").innerHTML =
        "Your BMI: " + bmi;
}