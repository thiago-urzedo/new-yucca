export type Heuristic = "kmeans" | "silhouette" | "average" | "birch";

export interface CrawlerConfig {
  maxSeedPages: number;
  maxVisitedPages: number;
  genreWeight: number;
  contentWeight: number;
  urlWeight: number;
  genreContentWeight: number;
  expandTerms: boolean;
  heuristic: Heuristic;
}

export interface GeneratedTerms {
  conteudo: string[];
  genero: string[];
}

export interface Terms {
  content: string[];
  genre: string[];
}

export interface CollectionItem {
  id: number;
  url: string;
  similarity: number;
}

export interface StartCollectRequest extends Terms {
  config: CrawlerConfig;
  seedUrls: string[];
  customSimilarity: number;
}

export interface CollectedConfig {
  max_seed_pages: number;
  max_visited_pages: number;
  genre_weight: number;
  content_weight: number;
  url_weight: number;
  genre_content_weight: number;
  expand_terms: boolean;
  heuristic: Heuristic;
}

export interface StartCollectResponse {
  collection: CollectionItem[];
  terms: Terms;
  config: CollectedConfig;
  seeds_urls: string[];
  similarity: number;
}

export interface ExportCollectionRequest {
  collection: CollectionItem[];
}
