const productmodel = require('../models/productmodel')




exports.addproducts = async (req, res) => {

    try {
        const { name, price, description, imgurl } = req.body
        const newproduct = new productmodel({ name, price, description, imgurl })
        await newproduct.save()
        res.status(201).json(newproduct)



    }
    catch (err) {
        res.status(401).json(err)

    }





}

exports.getallproducts = async (req, res) => {
    try {
        const allproducts = await productmodel.find()
        res.status(200).json(allproducts)



    }
    catch (err) {
        res.status(401).json(err)
    }

}

exports.getproductBYID = async (req, res) => {
    try {

        const { id } = req.params
        const productsbyID = await productmodel.findById(id)
        res.status(200).json(productsbyID)





    }
    catch (err) {
        res.status(err).json(err)
    }
}

exports.deleteproductBYID = async (req, res) => {
    try {
        const { id } = req.params
        const deleteproduct = await productmodel.findByIdAndDelete(id)
        res.status(200).json(deleteproduct)

    }
    catch (err) {
        res.status(401).json(err)
    }
}

exports.updateproductBYID = async (req, res) => {
    try {
        const { name, price, description, imgurl } = req.body
        const {id}=req.params

        const updateproducts=await productmodel.findByIdAndUpdate(id,{name,price,description,imgurl})
        res.status(200).json(updateproducts)




    }
    catch (err) {
        res.status(401).json(err)
    }
}