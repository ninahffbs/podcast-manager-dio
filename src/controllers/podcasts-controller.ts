import { IncomingMessage, ServerResponse } from 'http'
import { serviceListEpisodes } from "../services/list-episodes-service"
import { serviceFilterEpisodes } from '../services/filter-episodes-service';
import { filterPodcastModel } from '../../models/filter-podcast-model';

export const getListEpisodes = async(req : IncomingMessage, resp: ServerResponse) => {

    const content = await serviceListEpisodes();
    resp.writeHead(content.statusCode, {"content-type":"application/json"});
    resp.end(JSON.stringify(content.body));  
};

export const getFilterEpisodes = async(req: IncomingMessage, resp: ServerResponse)=>{
    const content: filterPodcastModel = await serviceFilterEpisodes(req.url);
    resp.writeHead(content.statusCode, {"content-type":"application/json"});
    resp.end(JSON.stringify(content.body)); 
}