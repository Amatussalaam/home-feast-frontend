console.log("Home Feast Loaded Successfully");

const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.05)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });
});
/* =========================
   CART COUNT
========================= */

function updateCartCount(){

    const cart =
    JSON.parse(
        localStorage.getItem(
            "homeFeastCart"
        )
    ) || [];

    let totalItems = 0;

    cart.forEach(item=>{

        totalItems += item.quantity;

    });

    const cartCount =
    document.getElementById(
        "cartCount"
    );

    if(cartCount){

        cartCount.innerText =
        totalItems;

    }

}

updateCartCount();
/* =========================
   ADD TO CART
========================= */

const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        const image = button.dataset.image;

        let cart =
        JSON.parse(
            localStorage.getItem("homeFeastCart")
        ) || [];

        const existingItem =
        cart.find(item => item.name === name);

        if(existingItem){

            existingItem.quantity++;

        }

        else{

            cart.push({

                name:name,
                price:price,
                image:image,
                quantity:1

            });

        }

        localStorage.setItem(
            "homeFeastCart",
            JSON.stringify(cart)
        );
 updateCartCount();
        alert(`${name} added to cart! 🛒`);

    });

});
function selectPlan(plan){

    localStorage.setItem(
        "selectedPlan",
        plan
    );

    window.location.href =
    "subscription.html";

}


const selectedPlan =

localStorage.getItem(
    "selectedPlan"
);

if(selectedPlan){

    let planId = "";

    if(selectedPlan === "Basic Plan"){

        planId = "basic-plan";

    }

    else if(selectedPlan === "Family Plan"){

        planId = "family-plan";

    }

    else if(selectedPlan === "Premium Plan"){

        planId = "premium-plan";

    }

    else if(selectedPlan === "Student Plan"){

        planId = "student-plan";

    }

    const card =

    document.getElementById(
        planId
    );

    if(card){

        card.scrollIntoView({

            behavior:"smooth",

            block:"center"

        });

        card.classList.add(
            "active-plan"
        );

    }

}

function logout(){

    localStorage.removeItem("token");

    localStorage.removeItem("currentUser");

    window.location.href="login.html";

}