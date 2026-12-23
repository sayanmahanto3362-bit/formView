const express = require('express');
const app = express();
const productRoute = require('./Router/productrouter');

app.use('/api/products',productRoute);

app.listen(3000,()=>{
    console.log("server running on local host 3000");
});

