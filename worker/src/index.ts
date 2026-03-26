import {createClient} from 'redis'
const client = createClient();

async function codeRunner(){
    //run test case
    
    await new Promise((resolve)=>setTimeout(resolve,1000));

    console.log("accepted...")

}

async function check(){
    while(1){
        const submission = await client.brPop('submission',0);
        await codeRunner();
    }
}


function main(){
    client.connect();
    check();
}


main()