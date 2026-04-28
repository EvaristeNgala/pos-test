function TicketScreen({
cart,
setScreen
}){

const total = cart.reduce(
(sum,item)=>sum+item.price,
0
);

const styles={

page:{
background:"#242424",
minHeight:"100vh",
color:"white",
fontFamily:"Arial",
display:"flex",
flexDirection:"column"
},

header:{
background:"#2d2d2d",
padding:"10px",
display:"flex",
justifyContent:"space-between",
alignItems:"center",
fontSize:"15px"
},

leftHeader:{
display:"flex",
gap:"10px",
alignItems:"center"
},

back:{
cursor:"pointer",
fontSize:"30px"
},

badge:{
border:"1px solid #999",
padding:"5px 10px"
},

body:{
padding:"30px",
flex:1
},

line:{
display:"flex",
justifyContent:"space-between",
marginBottom:"35px",
fontSize:"30px"
},

total:{
display:"flex",
justifyContent:"space-between",
marginTop:"50px",
fontSize:"40px",
fontWeight:"bold"
},

bottom:{
display:"flex"
},

saveBtn:{
flex:1,
background:"#43a047",
border:"none",
padding:"30px",
color:"white",
fontSize:"22px",
fontWeight:"bold"
},

payBtn:{
flex:1,
background:"#43a047",
border:"none",
padding:"30px",
color:"white",
fontSize:"22px",
fontWeight:"bold"
}

};

return(
<div style={styles.page}>

<div style={styles.header}>

<div style={styles.leftHeader}>

<span
style={styles.back}
onClick={()=>setScreen("catalogue")}
>
←
</span>

<span>
Ticket
</span>

<span style={styles.badge}>
{cart.length}
</span>

</div>

<div>
+ ⋮
</div>

</div>


<div style={styles.body}>

{cart.length===0 && (
<h2>Aucun article</h2>
)}

{cart.map((item,index)=>(
<div
key={index}
style={styles.line}
>

<span>
{item.name} x1
</span>

<span>
FC{item.price}
</span>

</div>
))}

<hr/>

<div style={styles.total}>
<span>Total</span>
<span>FC{total}</span>
</div>

</div>


<div style={styles.bottom}>

<button style={styles.saveBtn}>
ENREGISTRER
</button>

<button 
style={styles.payBtn}
onClick={()=>setScreen("payment")}
>
PAYER
</button>

</div>

</div>
)

}

export default TicketScreen;