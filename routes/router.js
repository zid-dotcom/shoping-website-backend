const productcontroller=require('../controllers/productcontroller')
const usercontroller=require('../controllers/usercontroller')
const jwtmiddleware=require('../middlewares/jwtmiddlewares')

const express=require('express')
const router=express.Router()

router.post('/add',jwtmiddleware,productcontroller.addproducts)
router.get('/public/get', productcontroller.getallproducts);

router.get('/get/:id',jwtmiddleware,productcontroller.getproductBYID)
router.delete('/delete/:id',jwtmiddleware,productcontroller.deleteproductBYID)
router.put('/edit/:id',jwtmiddleware,productcontroller.updateproductBYID)


// user routes


router.post('/login',usercontroller.userLogin)
router.post('/reg',usercontroller.userRegister)

module.exports=router