export default function loadMenu(){
    const content = document.querySelector("#content");
    const menuDiv = document.createElement("div");

    const headline = document.createElement("h1");
    headline.textContent = "Kuradoberi's Menu";

    const dish1 = document.createElement("p");
    dish1.textContent = "Noodles - $15";
    
    const dish2 = document.createElement("p");
    dish2.textContent = "Dim Sum Platter - $12";

    const dish3 = document.createElement("p");
    dish3.textContent = "Special Fried Rice - $10";

    menuDiv.appendChild(headline);
    menuDiv.appendChild(dish1);
    menuDiv.appendChild(dish2);
    menuDiv.appendChild(dish3);

    content.appendChild(menuDiv);
}