import * as http from 'http';
import {getFilterEpisodes, getListEpisodes} from './controllers/podcasts-controller'

const server = http.createServer(
    async(req: http.IncomingMessage, resp: http.ServerResponse) => {
        if(req.method === "GET" && req.url === "/api/list"){
            await getListEpisodes(req, resp);
        }
        else if(req.method === "GET" && req.url === "/api/episode"){
            await getFilterEpisodes(req, resp);
        }
    }
);

const port = process.env.PORT;

server.listen(port, ()=>{
    console.log(`servidor rodando na porta ${port}`);
})
