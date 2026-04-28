function ProductGrid({
products,
cart,
addProduct,
setScreen
}){

const total = cart.reduce(
(sum,item)=>sum+item.price,
0
);

const styles={

app:{
background:"#242424",
minHeight:"100vh",
color:"white",
fontFamily:"Arial"
},

topBar:{
height:"65px",
background:"#2c2c2c",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"0 15px"
},

leftTop:{
display:"flex",
alignItems:"center",
gap:"20px",
fontSize:"24px"
},

badge:{
border:"1px solid #aaa",
padding:"4px 8px",
fontSize:"18px"
},

rightTop:{
fontSize:"24px"
},

actionBar:{
display:"flex",
margin:"20px"
},

greenButton:{
flex:1,
background:"#43a047",
border:"none",
padding:"28px",
color:"white",
fontWeight:"bold",
fontSize:"18px"
},

filterBar:{
margin:"0 20px 20px",
background:"#2c2c2c",
padding:"18px",
display:"flex",
justifyContent:"space-between",
fontSize:"22px"
},

grid:{
display:"grid",
gridTemplateColumns:"repeat(3,1fr)",
gap:"8px",
padding:"10px"
},

card:{
position:"relative",
height:"170px",
background:"#555",
cursor:"pointer",
overflow:"hidden"
},

image:{
width:"100%",
height:"100%",
objectFit:"cover"
},

label:{
position:"absolute",
bottom:0,
left:0,
right:0,
background:"rgba(180,180,180,.45)",
padding:"8px",
textAlign:"center",
fontSize:"20px"
}

};

return(
<div style={styles.app}>

{/* HEADER */}
<div style={styles.topBar}>

<div style={styles.leftTop}>
<span>☰</span>

<span
onClick={()=>setScreen("ticket")}
style={{cursor:"pointer"}}
>
Ticket
</span>

<span
style={styles.badge}
onClick={()=>setScreen("ticket")}
>
{cart.length}
</span>

</div>

<div style={styles.rightTop}>
+ ⋮
</div>

</div>


{/* GREEN BUTTONS */}
<div style={styles.actionBar}>

<button style={styles.greenButton}>
TICKETS OUVERTS
</button>

<button style={styles.greenButton}
onClick={()=>setScreen("payment")}
>
PAYER FC{total}
</button>

</div>


{/* FILTER BAR */}
<div style={styles.filterBar}>
<span>
Tous les articles ▼
</span>

<span>
🔍
</span>
</div>


{/* PRODUCTS */}
<div style={styles.grid}>

{products.map(product=>(
<div
key={product.id}
style={styles.card}
onClick={()=>addProduct(product)}
>

<img
src={product.image}
alt=""
style={styles.image}
/>

<div style={styles.label}>
{product.name}
</div>

</div>
))}

</div>

</div>
)

}

export default ProductGrid;