// 定义一个接口：Movie 对象必须包含这些属性
export interface Movie {
  imdbID: string;           // 电影的唯一 ID
  Title: string;            // 电影名称
  Year: string;             // 上映年份
  Poster: string;           // 海报图片 URL
  Type: string;             // 类型：movie / series / episode
}


// MovieDetails 继承 Movie 的所有属性，并扩展详情字段
export interface MovieDetails extends Movie {
  Genre: string;            // 类型：Action, Drama, Comedy...
  Director: string;         // 导演
  Actors: string;           // 主演
  Plot: string;             // 剧情简介
  Runtime: string;          // 片长：如 "142 min"
  Released: string;         // 上映日期
}