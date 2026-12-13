const express=require('express');
const axios=require('axios');

const app=express()


app.get('/users',(req,res)=>{
    axios.get('https://jsonplaceholder.typicode.com/users').then(response=>{
        res.json(response.data);

    }).catch(error=>{
        res.status(500).json({
            message:"Api request failed"
        })
    })
    
})

app.listen(3000,()=>{
    console.log('Server running on port 3000');

})