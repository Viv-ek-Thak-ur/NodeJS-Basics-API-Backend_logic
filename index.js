const http = require('http');
const port = 3000 ;

let todoList = ["Play Cricket" , "Study"];

const server = http.createServer((req,res)=>{
    
    console.log("hello I am a running server");
    //pulling method and url to work around todoList
    const {method , url} = req ;

    switch (true) {
        case url === "/" && method === "GET":
            res.writeHead(200,{"Content-Type" : "html/text"});
            res.end(`<h3>Todo List</h3>`)
            break;
        case url === "/todos" && method === "GET":
            res.writeHead(200,{"Content-Type" : "application/json"});
            res.end(JSON.stringify(todoList));
            break;
         case url === "/todos" && method === "POST":
            let postBody = "";
            req.on("data" , (chunk)=>{
                postBody += chunk ;
            });
            req.on("end" ,()=>{
              try {
                const data = JSON.parse(postBody);
                const name = data.name ;
                if(typeof name === "string" && name.trim() != ""){
                    todoList.push(name.trim());
                    res.writeHead(201);
                    res.end();
                } else{
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Invalid 'name' in request body" }));
                } 
              } catch (error) {
                 res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON" }));
              }  
                
            });
            break;          
            
            case url === "/todos" && method === "DELETE":
            let delBody = "";
            req.on("data" , (chunk)=>{
                delBody += chunk ;
            });
            req.on("end" ,()=>{
              try {
                const data = JSON.parse(delBody);
                const name = data.name ;
                if(typeof name === "string" && name.trim() != ""){
                    const index = todoList.indexOf(name.trim())
                    if(index !== -1){
                        todoList.splice(index,1);
                        res.writeHead(204); 
                        res.end();
                    }else {
                                res.writeHead(404, { "Content-Type": "application/json" });
                                res.end(JSON.stringify({ message: "Todo item not found" }));
                            }
                } else{
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ message: "Invalid 'name' in request body" }));
                } 
              } catch (error) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ message: "Invalid JSON" }));
              }  
                
            });
            break;          
        default:
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Route not found");
            break;
    }
    
});

server.listen(port , ()=>{
    console.log(`Listening.... at port ${port}`);
})