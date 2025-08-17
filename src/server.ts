import * as http from 'http';
import {getListEpisodes} from './controllers/podcasts-controller'

const server = http.createServer(
    async(req: http.IncomingMessage, resp: http.ServerResponse) => {
        if(req.method === "GET"){
            await getListEpisodes(req, resp);
        }
    }
);

const port = process.env.PORT;

server.listen(port, ()=>{
    console.log(`servidor rodando na porta ${port}`);
})
