const express=require('express');
const axios=require('axios');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());
const PI_API_KEY="TA_CLE_PI_ICI";
const PI_API="https://api.minepi.com/v2";
app.get('/',(req,res)=>{res.send('Serveur SALIMA OK - Ali');});
app.post('/approve',async(req,res)=>{
  const {paymentId}=req.body;
  try{await axios.post(`${PI_API}/payments/${paymentId}/approve`,{},{headers:{Authorization:`Key ${PI_API_KEY}`}});res.json({ok:true});}
  catch(e){res.json({ok:false,error:e.message});}
});
app.post('/complete',async(req,res)=>{
  const {paymentId,txid}=req.body;
  try{await axios.post(`${PI_API}/payments/${paymentId}/complete`,{txid},{headers:{Authorization:`Key ${PI_API_KEY}`}});res.json({ok:true});}
  catch(e){res.json({ok:false,error:e.message});}
});
const PORT=process.env.PORT||3000;
app.listen(PORT,()=>console.log("Serveur SALIMA sur "+PORT));
