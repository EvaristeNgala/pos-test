function ReceiptScreen({
total,
received,
change,
setScreen,
setCart
}){

const styles={

page:{
background:"#242424",
minHeight:"100vh",
color:"white",
fontFamily:"Arial",
display:"flex",
flexDirection:"column"
},

top:{
padding:"60px 35px"
},

summary:{
display:"flex",
justifyContent:"space-between",
fontSize:"30px",
marginBottom:"20px"
},

labels:{
display:"flex",
justifyContent:"space-between",
fontSize:"15px",
color:"#aaa",
marginBottom:"100px"
},

button:{
width:"100%",
background:"#444",
border:"1px solid #666",
padding:"32px",
color:"white",
fontSize:"26px",
marginBottom:"30px"
},

greenButton:{
marginTop:"auto",
background:"#43a047",
border:"none",
padding:"35px",
fontSize:"28px",
fontWeight:"bold",
color:"white"
}

};


const validateOrder=()=>{
alert("Commande validée");
/* ici plus tard déduire stock */
};

const newSale=()=>{
setCart([]);
setScreen("catalogue");
};

const printReceipt=()=>{
window.print();
};

return(
<div style={styles.page}>

<div style={styles.top}>

<div style={styles.summary}>
<span>FC{received}</span>
<span>FC{change}</span>
</div>

<div style={styles.labels}>
<span>Total payé</span>
<span>Rendu monnaie</span>
</div>


<button
style={styles.button}
onClick={printReceipt}
>
🖨 IMPRIMER LE REÇU
</button>


<button
style={styles.button}
onClick={validateOrder}
>
✅ VALIDER COMMANDE
</button>

</div>


<button
style={styles.greenButton}
onClick={newSale}
>
✔ NOUVELLE VENTE
</button>

</div>
)

}

export default ReceiptScreen;