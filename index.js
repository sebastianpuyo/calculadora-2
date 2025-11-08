const express = require('express');
const app = express();
const port = 3000;

app.get('/suma/:num1/:num2',(req,res)=>{
    const n1=parseInt(req.params.num1);
    const n2=parseInt(req.params.num2);

    const resultado=(n1)+(n2);
    res.send('la operacion de '+n1+' + '+n2+' : '+resultado);
});

app.get('/resta/:num1/:num2',(req,res)=>{
    const n1=parseInt(req.params.num1);
    const n2=parseInt(req.params.num2);
    const resultado=(n1)-(n2);
    res.send('la operacion de '+n1+' - '+n2+' : '+resultado);
});

app.get('/multiplicacion/:num1/:num2',(req,res)=>{
    const n1=parseInt(req.params.num1);
    const n2=parseInt(req.params.num2);
    const resultado=(n1)*(n2);
    res.send('la operacion de '+n1+' * '+n2+' : '+resultado);
});

app.get('/division/:num1/:num2',(req,res)=>{
    const n1=parseInt(req.params.num1);
    const n2=parseInt(req.params.num2);
    const resultado=(n1)(n2);
    res.send('la operacion de '+n1+' / '+n2+' : '+resultado);
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});