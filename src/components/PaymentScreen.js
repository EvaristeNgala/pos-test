import { useState } from "react";

function PaymentScreen({
cart,
setScreen,
setReceived,
setChange
}){

const total=cart.reduce(
(sum,item)=>sum+item.price,
0
);

const [received,setReceivedLocal]=useState(total);


const styles={

page:{
background:"#242424",
minHeight:"100vh",
color:"white",
fontFamily:"Arial"
},

header:{
height:"70px",
background:"#2c2c2c",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"0 20px",
fontSize:"28px"
},

main:{
padding:"35px"
},

amount:{
fontSize:"40px",
textAlign:"center",
marginTop:"50px"
},

sub:{
textAlign:"center",
fontSize:"16px",
color:"#aaa",
marginBottom:"80px"
},

label:{
color:"#43a047",
fontSize:"20px",
marginBottom:"20px"
},

input:{
width:"100%",
background:"transparent",
border:"none",
borderBottom:"2px solid #888",
color:"white",
fontSize:"30px",
padding:"20px 0",
marginBottom:"60px"
},

payButton:{
width:"100%",
background:"#444",
border:"1px solid #666",
padding:"15px",
marginBottom:"20px",
color:"white",
fontSize:"20px",
fontWeight:"bold"
}

};



const cashPayment=()=>{

const changeAmount=
Number(received)-Number(total);

if(changeAmount<0){
alert("Montant insuffisant");
return;
}

/* envoyer données vers écran reçu */
setReceived(received);
setChange(changeAmount);

/* ouvrir écran final */
setScreen("receipt");

};



return(
<div style={styles.page}>

<div style={styles.header}>

<span
onClick={()=>setScreen("ticket")}
>
←
</span>

<span>
DIVISER
</span>

</div>



<div style={styles.main}>

<div style={styles.amount}>
FC{total}
</div>

<div style={styles.sub}>
Montant total
</div>


<div style={styles.label}>
Espèces reçus
</div>


<input
type="number"
value={received}
onChange={(e)=>
setReceivedLocal(
e.target.value
)
}
style={styles.input}
/>



<button
style={styles.payButton}
onClick={cashPayment}
>
💵 ESPÈCES
</button>


<button style={styles.payButton}>
💳 CARTE
</button>

</div>

</div>
)

}

export default PaymentScreen;