const socket=io()
const chatform=document.getElementById('chat-form')
const messageInput= document.getElementById('message-input')
const chatBox= document.getElementById('chat-box')
//handle form submission
chatform.addEventListener('submit',(e)=>{
    e.preventDefault()
    const message=messageInput.value 
    if(message){
        socket.emit('chatMessage',message)
        messageInput.value=''
    }
 
})

socket.on('chatMessage',({user,text}) => {
    const messageElement=document.createElement('div')
    messageElement.classList.add('message',user.toLowerCase()==='you '?'user':'bot')
    messageElement.textContent=`${user}:${text}`
    messageElement.style.backgroundColor='grey'
    messageElement.style.padding='7px'
    messageElement.style.textAlign='center'
    messageElement.style.borderRadius='10px'
    chatBox.appendChild(messageElement)
    chatBox.scrollTop=chatBox.scrollHeight //Auto-scroll to bottom
})