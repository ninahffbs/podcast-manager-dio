import { repositoryPodcast } from "../../repositories/podcasts-repository"
import { filterPodcastModel } from "../../models/filter-podcast-model";
import { StatusCode } from "../utils/status-code";

export const serviceFilterEpisodes = async(podcastName: string | undefined):Promise<filterPodcastModel> => {
    let responseFormat: filterPodcastModel = {
        statusCode: 0,
        body: []
    };

    const queryString = podcastName?.split("?p=")[1] || ""; //o [1] pega apenas a posição 1 do split;
    const data = await repositoryPodcast(queryString);

    if(data.length !== 0){
        responseFormat.statusCode = StatusCode.OK; 
    }
    else{
        responseFormat.statusCode = StatusCode.NoContent;
    }
    responseFormat.body = data;
    return responseFormat;
}