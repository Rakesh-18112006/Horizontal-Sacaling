import express from 'express';
  const app = express();
    app.get('/' , (req, res) => {
        res.send(`Hello from worker ${process.pid}`);
    });

    app.get('/pid' , (req ,res ) => {
        res.json({pid: process.pid});
    });

    app.get('/api/:n' , (req , res ) => {
        let n = parseInt(req.params.n);
        let result = 0;

        if(n > 1e7){
            n = 50000000;
        }
        
        for(let i=0 ; i<n ; i++){
            result += i;
        }
        res.json({result});
    })


export default app;
 