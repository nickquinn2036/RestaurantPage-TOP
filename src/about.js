export default function loadAbout(){
    const content = document.querySelector("#content");
    const aboutDiv = document.createElement("div");
    aboutDiv.classList.add("about-card");

    const headline = document.createElement("h1");
    headline.textContent = "About & Contact";

    const info = document.createElement("p");
    info.textContent = "Founded by the Iron Fist Chef herself, Jam Kuradoberi—funded by hard-won bounty money and an unbreakable dream to run the finest Chinese restaurant.";

    const contact = document.createElement("P");
    contact.textContent = "Location: Main Street | Hours: Mon-Sun, 11am - 10pm";

    aboutDiv.appendChild(headline);
    aboutDiv.appendChild(info);
    aboutDiv.appendChild(contact);
    
    content.appendChild(aboutDiv);
}