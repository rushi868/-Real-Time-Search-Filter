let users = [
    {
        name: "amisha rathore",
        pic: "https://images.unsplash.com/photo-1761839257864-c6ccab7238de?w=500&auto=format&fit=crop&q=60",
        bio: "silent and Enjoying the Nature",
    },
    {
        name: "kiara mehta",
        pic: "https://images.unsplash.com/photo-1767273066188-d17550d1241f?w=500&auto=format&fit=crop&q=60",
        bio: "Selling fruits and Vegetables",
    },
    {
        name: "isha oberoi",
        pic: "https://images.unsplash.com/photo-1761839256951-10c4468c3621?w=500&auto=format&fit=crop&q=60",
        bio: "walking through dreams in doc martens",
    },
    {
        name: "Ojin Oklawa",
        pic: "https://images.unsplash.com/photo-1761839257874-e56dfa2260cb?w=500&auto=format&fit=crop&q=60",
        bio: "He is a Hard Worker and Smart",
    },
    {
        name: "Omkar",
        pic: "https://images.unsplash.com/photo-1767570076534-abf94ea2ec61?w=500&auto=format&fit=crop&q=60",
        bio: "He is a Hard Worker and Smarter Compared to Others",
    },
    {
        name: "mohit",
        pic: "https://plus.unsplash.com/premium_photo-1766341850770-9c7bd261ccb5?w=500&auto=format&fit=crop&q=60",
        bio: "He is a Lover Boy",
    }
];

function showUsers (arr){
    arr.forEach(function(user){
            // Create card
const card = document.createElement("div");
card.classList.add("card");

// Create image
const img = document.createElement("img");
img.classList.add("bg-img");
img.src =user.pic;

// Create blurred layer
const blurredLayer = document.createElement("div");
blurredLayer.style.backgroundImage =`url(${user.pic})`;
blurredLayer.classList.add("blurred-layer");

// Create content
const content = document.createElement("div");
content.classList.add("content");

// Create heading
const heading = document.createElement("h3");
heading.textContent = user.name;

// Create paragraph
const para = document.createElement("p");
para.textContent =user.bio;

// Append content
content.appendChild(heading);
content.appendChild(para);

// Append all to card
card.appendChild(img);
card.appendChild(blurredLayer);
card.appendChild(content);

// Add card to body (or any container)

document.querySelector(".cards").appendChild(card);

    })
}
showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input",function(){
    let newUsers = users.filter((user)=>{
        return user.name.startsWith(inp.value);
    });
    document.querySelector(".cards").innerHTML = "";
    showUsers(newUsers);
});