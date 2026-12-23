const path = require('path');

const getProduct = (req,res)=>{
    res.status(200).sendFile(path.join(__dirname,"..","View","product.html"));
};

module.exports={
    getProduct
};