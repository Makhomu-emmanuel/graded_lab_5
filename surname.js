document.getElementById("blend-btn").addEventListener("click", function(event) {
    event.preventDefault();

    const surname = document.getElementById("surname").value.trim();
    const font = document.getElementById("font").value;
    const position = document.querySelector("input[name='pos']:checked").value;
    const output = document.getElementById("output");

    output.innerHTML = "";

    if (surname === "") {
        output.textContent = "Please enter a surname.";
        return;
    }

    let chars = surname.split("");

    if (position === "rev") {
        chars = chars.reverse();
    } else if (position === "rand") {
        chars = chars.sort(() => Math.random() - 0.5);
    }

    chars.forEach((char, i) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.fontFamily = font;

        if (position === "seq" || position === "rev") 
        {
            // diagonal spacing
            span.style.left = (15 * (i + 1)) + "px";
            span.style.top = (15 * (i + 1)) + "px";
        } 
        else if (position === "rand") 
        {
           
            span.style.left = Math.floor(Math.random() * 300) + "px";
            span.style.top = Math.floor(Math.random() * 100) + "px";
        }

        output.appendChild(span);
    });
});
