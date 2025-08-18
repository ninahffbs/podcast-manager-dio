import { IncomingMessage, ServerResponse } from 'http'
import { serviceListEpisodes } from "../services/list-episodes-service"
import { serviceFilterEpisodes } from '../services/filter-episodes-service';
import { StatusCode } from '../utils/status-code';

export const getListEpisodes = async(req : IncomingMessage, resp: ServerResponse) => {

    const content = await serviceListEpisodes();
    resp.writeHead(StatusCode.OK, {"content-type":"application/json"});
    resp.end(JSON.stringify(content));  
};

export const getFilterEpisodes = async(req: IncomingMessage, resp: ServerResponse)=>{
    const content = await serviceFilterEpisodes(req.url);
    resp.writeHead(StatusCode.OK, {"content-type":"application/json"});
    resp.end(JSON.stringify(content)); 
}