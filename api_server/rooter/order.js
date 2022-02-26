const express=require('express')
const router=express.Router()

const order_handler=require('../root_handler/order')


router.get('/order',order_handler.getOrder)

router.get('/delete',order_handler.deleteOrder)

router.get('/add',order_handler.addOrder)

module.exports=router

