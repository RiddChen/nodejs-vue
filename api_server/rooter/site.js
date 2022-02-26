const express=require('express')
const router=express.Router()

const site_handler=require('../root_handler/site')

router.get('/site',site_handler.getSite)

router.get('/siteupdate',site_handler.updateSite)

router.get('/sitedelete',site_handler.deleteSite)

module.exports=router