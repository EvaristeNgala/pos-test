import { useState } from "react";

import ProductGrid from "./components/ProductGrid";
import TicketScreen from "./components/TicketScreen";
import PaymentScreen from "./components/PaymentScreen";
import ReceiptScreen from "./components/ReceiptScreen";


function App(){

const products=[
{
id:1,
name:"Bora",
price:500,
image:"https://via.placeholder.com/300"
},
{
id:2,
name:"Cake",
price:500,
image:"https://via.placeholder.com/300"
},
{
id:3,
name:"Aquafina",
price:1000,
image:"https://via.placeholder.com/300"
}
];


/* états */
const [cart,setCart]=useState([]);

const [screen,setScreen]=useState(
"catalogue"
);

const [received,setReceived]=useState(0);

const [change,setChange]=useState(0);



const addProduct=(product)=>{
setCart([...cart,product]);
};



/* écran ticket */
if(screen==="ticket"){
return(
<TicketScreen
cart={cart}
setScreen={setScreen}
/>
)
}



/* écran paiement */
if(screen==="payment"){
return(
<PaymentScreen
cart={cart}
setScreen={setScreen}
setReceived={setReceived}
setChange={setChange}
/>
)
}



/* écran reçu final */
if(screen==="receipt"){
return(
<ReceiptScreen
received={received}
change={change}
setScreen={setScreen}
setCart={setCart}
/>
)
}



/* écran catalogue */
return(
<ProductGrid
products={products}
cart={cart}
addProduct={addProduct}
setScreen={setScreen}
/>
)

}


export default App;