const users = [
  {
    name: "Vanshika",
    image:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    bio: "ver good girl"
  },
  {
    name: "Aarav",
    image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    bio: "Love travelling and exploring new places."
  },
  {
    name: "Priya",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
    bio: "Dream big, stay positive, and keep smiling."
  },
  {
    name: "Rahul",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    bio: "Fitness freak and music lover."
  },
  {
    name: "Ananya",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400",
    bio: "Creating memories and chasing dreams."
  },
  {
    name: "Kabir",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    bio: "Coffee, coding, and good conversations."
  },
  {
    name: "Meera",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400",
    bio: "A little bit of sunshine and a lot of ambition."
  },
  {
    name: "Arjun",
    image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400",
    bio: "Adventure seeker and technology enthusiast."
  }
];

 function showUsers(arr){
       

    arr.forEach(function(user){
        const card=document.createElement("div");
        card.classList.add("card");
        const img=document.createElement("img");
        img.src=user.image;
        img.classList.add("bg-img");
        const blurredLayer=document.createElement("div");
        blurredLayer.style.backgroundImage='url(${user.image})';
        blurredLayer.classList.add("blurred-layer");
        const content=document.createElement("div");
         content.classList.add("content");
         const heading=document.createElement("h3");
         heading.textContent=user.name;
         const para=document.createElement("p");
         para.textContent=user.bio;
         content.appendChild(heading);
         content.appendChild(para);
         card.appendChild(img);
         card.appendChild(blurredLayer);
         card.appendChild(content);
         document.querySelector(".cards").appendChild(card);

    });
 }
 showUsers(users);
 let inp=document.querySelector(".seconde");
 inp.addEventListener("input",function(){
    let newUsers=users.filter((user)=>{
        return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
    });
    document.querySelector(".cards").innerHTML= "";
    showUsers(newUsers);
 });