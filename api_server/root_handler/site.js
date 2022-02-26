//导入数据库操作模块
const db=require('../db/index')

//导入token包
const jwt=require('jsonwebtoken')


exports.getSite=(req,res)=>{
    const movie=req.query.movie 
    
    const sql=`select * from ev_site where movie_name=?`
    db.query(sql,movie,(err,results)=>{
        if(err) return res.cc(err)
        res.send({
            status:0,
            message:'获取座位信息成功！',
            data:results,
        })
    })
}

exports.updateSite=(req,res)=>{
    //增加site表中字段
    const item=req.query
    const sql2=`insert into ev_site (movie_name,site,user_name)values(?,?,?)`
    db.query(sql2,[item.movie_name,item.seat,req.user.username],(err,results)=>{
        if(err) return res.cc(err)
        res.cc('位置已锁定！')
    })
}

exports.deleteSite=(req,res)=>{
    const siteInfo=req.query
    const sql2=`update ev_site set is_delete=1 where movie_name=? and site=? and is_delete=0`
    db.query(sql2,[siteInfo.movie_name,siteInfo.seat],(err,results)=>{
        if(err) return res.cc(err)
        res.send({
            status:0,
            message:'假删除成功！',
            data:results,
        })
    })
}



