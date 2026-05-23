import express from "express"
import cors from "cors"
import { json  } from "express";

const app = express();
app.use(cors());
app.use(express.json()); 
app.listen(5050 , ()=>{
    console.log("Server is running ")
})

const products = [
    {
        id: 1,
        name: "Iphone ",
        price: 45000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhUQMdRCgvnDqcfsQuKiyq-lukn9O8-jF9_w&s",
        desc: "Iphone",
    },
    {
        id: 2,
        name: "Iphone ",
        price: 65000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhUQMdRCgvnDqcfsQuKiyq-lukn9O8-jF9_w&s",
        desc: "12 Pro max",
    },
    {
        id: 3,
        name: "Iphone ",
        price: 55000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhUQMdRCgvnDqcfsQuKiyq-lukn9O8-jF9_w&s",
        desc: "13 Pro max"
    },

]

app.get("/products", (req,res)=>{
    res.send(products)
})
app.post("/products", (req, res)=>{
    const newProduct = req.body;
     newProduct.id = Date.now(); 
    products.push(newProduct);
    res.status(201).json(newProduct)
})
app.put("/products/:id" , (req,res)=>{
    const {id} = req.params;
    const updateProduct = req.body;

    const index = products.findIndex((product) => product.id ===parseInt(id))
    if(index !== -1){
        products[index] = { ...products[index], ...updateProduct}
        res.json(products)
    }else{
        res.status(404).json({message:"Product not found!!"})
    }
})
app.delete("/products/:id", (req, res) => {
    const { id } = req.params;
    const index = products.findIndex((product) => product.id === parseInt(id));
    if (index !== -1) {
        products.splice(index, 1);
        res.status(200).json(products); 
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});



