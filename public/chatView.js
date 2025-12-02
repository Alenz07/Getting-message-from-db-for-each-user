console.log("this is working")
const token = localStorage.getItem("token")

async function sendChats(event){
    event.preventDefault()
    console.log("this is working")
    const msg  = document.getElementById("messageInput").value

    axios.post("http://localhost:2000/chat",{msg},{
        headers:{"authorization":token}
    })
    receiveChats()
}
async function receiveChats(){
    try {
        const res = await axios.get("http://localhost:2000/chat", {
            headers: { "authorization": token }
        });
        console.log(res)
    } catch (error) {
        console.log(error)
    }
}