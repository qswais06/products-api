const express = require('express');
const router = express.Router();

let products = [
 { id: 1, name: "Laptop", price: 1200 },
 { id: 2, name: "Phone", price: 800 }
];
let nextId=3;
router.get('/',(req,res)=>{
    res.json(products);
});

router.post('/',(req,res)=>{
    const{name,price}= req.body;
    if(!name || price == undefined){
        return res.status(400).json({message: 'invalid'});
    }
    const newProduct ={id:nextId++, price, name};
    products.push(newProduct);
    res.status(201).json(newProduct);
});

router.delete('/:id',(req,res)=>{
    const id = req.params.id;
    products =products.filter((p)=> p.id!==id);
    res.json({ message: 'Product deleted' });
})


module.exports=router;