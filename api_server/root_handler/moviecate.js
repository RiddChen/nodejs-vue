//这是路由处理模块

//导入数据库操作模块
const db=require('../db/index')

//获取电影分类列表的处理函数
exports.getMovieCates=(req,res)=>{
    //res.send('ok')
    const sql=`select * from ev_movie where is_delete=0`
    //调用db.query()执行sql语句
    db.query(sql,(err,results)=>{
        if(err) return res.cc(err)
        res.send({
            status:0,
            message:'获取电影数据成功',
            data:results,
        })
    })
}

exports.searchMovie=(req,res)=>{
    const sname="%"+req.query.input+"%"
    const sql=`select * from ev_movie where is_delete=0 and movie_name like ?`
    db.query(sql,sname,(err,results)=>{
        if(err) return res.cc(err)
        if(results.length === 0) res.cc('未查询到！')
        res.send({
            status:0,
            message:'搜索成功！',
            data:results,
        })
    })
}