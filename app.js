const express= require('express')
const http=require('http')
const {Server}= require('socket.io')
const {GoogleGenerativeAI} = require('@google/generative-ai')

const app=express()
const server=http.createServer(app)
const io=new Server(server)
app.use(express.static('public'))

//initialize Gemini API

const apiKey = 'AIzaSyCEs7RcwXPfwab13IozMCfkJkvKx6ygDRw'
const genAI = new GoogleGenerativeAI(apiKey)
const model = genAI.getGenerativeModel({model: 'gemini-2.5-pro'})


// const responses={ 
//     'hello':'Hi there! How can i help you?',
//     'how are you':'Doing great,thanks for asking!',
//     'bye':'Goodbye! Have a great day!',
//     'default':"Sorry, I didn't understand that. Try saying 'hello','how are you',or 'bye' " 
//}
io.on('connection',(socket)=>{
    console.log('A user connected:',socket.id)
    //handle incoming messages
    socket.on('chatMessage',async (msg)=>{
        console.log('Message recieved:',msg)
        //determine the response based on the message
        // const lowerMsg=msg.toLowerCase()
        // const reply=responses[lowerMsg] || responses['default']
        //send the message back to client
        socket.emit('chatMessage',{user:'You',text:msg})
       
        try{
            const prompt=`You are a friendly chat bot.Respond this message in a concise ,conversational way:"${msg}"`
       const result = await model.generateContent(prompt)
       const reply = await result.response.text()
       //send the bots replyy
       socket.emit('chatMessage',{user:'Bot',text:reply})
        }catch(error){
          console.error(error)  
          socket.emit('chatMessage',{user:'Bot', text:'Oops, something went wrong!Try again'})
        }
    })
    socket.on('disconnect',()=>{
        console.log('User disconnected:',socket.id)
    })
})

//start the server
server.listen(3000,()=>{
    console.log('Server running on port 3000!')
})


