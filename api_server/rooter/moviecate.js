//这是电影分类的路由模块
const express=require('express')
const router=express.Router()

//导入电影分类的路由处理函数模块
const movieCate_handler=require('../root_handler/moviecate')

//获取电影分类列表数据的路由
router.get('/cates',movieCate_handler.getMovieCates)
router.get('/search',movieCate_handler.searchMovie)

module.exports=router