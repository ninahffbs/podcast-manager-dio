# Nome do Aplicativo
Podcast Manager

# Descrição
Um app ao estilo netflix onde eu possa centralizar diferentes episódios de podcast separados por categoria

# Domínio
Podcasts feitos em vídeo

# Features
- Listar os episódios de podcasts em sessões de categorias
    - [saúde, fitness, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como
- Listar os episódios de podcasts em sessões de categorias
Vou retornar em uma api rest (json) o nome do podcast, nome do episódio, imagem de capa e link para o youtube
```js
[
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "",
        categorie: ["saúde", "fitness"]
    },
]