export default function loadHome(){

    const content = document.querySelector("#content");

    const homeDiv = document.createElement("div");

    const headline = document.createElement("h1");
    headline.textContent = "Welcome to Kuradoberi's Restaurant";

    const description = document.createElement("p");
    description.textContent = "Authentic Chinese cuisine delivered by the one and only Jam Kuradoberi, chef, martial artist and entrepreneur."

    homeDiv.appendChild(headline);
    homeDiv.appendChild(description);

    content.appendChild(homeDiv);
}