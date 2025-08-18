import { IncomingMessage, ServerResponse } from 'http'
import { serviceListEpisodes } from "../services/list-episodes-service"
import { serviceFilterEpisodes } from '../services/filter-episodes-service';

export const getListEpisodes = async(req : IncomingMessage, resp: ServerResponse) => {

    const content = await serviceListEpisodes();
    resp.writeHead(200, {"content-type":"application/json"});
    resp.end(JSON.stringify(content));  
};

export const getFilterEpisodes = async(req: IncomingMessage, resp: ServerResponse)=>{
    const content = await serviceFilterEpisodes("hiya");
    resp.writeHead(200, {"content-type":"application/json"});
    resp.end(JSON.stringify(content)); 
}