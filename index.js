const http=require('http');
const express=require('express');
const path=require('path');
const {Server}=require('socket.io');


const app=express();
const server=http.createServer(app);
const io=new Server(server);

//server io
io.on('connection',(socket)=>{
    socket.on('user-message',(msg)=>{
        io.emit('user-message',msg);
    });
})


app.use(express.static(path.resolve('./public')));

app.get('/', (req, res) => {
    return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});



server.listen(9000,()=>{
    console.log('Server is running on http://localhost:9000');
});