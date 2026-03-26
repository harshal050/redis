import express, { Response ,Request } from 'express'
import {createClient} from 'redis'

const client = createClient();
const app = express();

const PORT = 3001

app.use(express.json());

app.post("/submit", async (req:Request,res:Response)=>{
    try{
        const data =  req.body;
        await client.lPush("submission",JSON.stringify(data));
        res.json({msg:"submission done.."})
    }catch(err){
        res.json({err})
    }
})


function main(){
    client.connect();
    app.listen(PORT,()=>{
        console.log("server is listen on port "+PORT)
    }) 
}


main()