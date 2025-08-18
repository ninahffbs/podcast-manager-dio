import { IncomingMessage } from "http";
import { repositoryPodcast } from "../../repositories/podcasts-repository"

export const serviceFilterEpisodes = async(podcastName: string | undefined) => {
    const queryString = podcastName?.split("?p=")[1] || ""; //o [1] pega apenas a posição 1 do split;
    const data = await repositoryPodcast(queryString);
    return data;
}