export interface Genre {
    id: number;
    name: string;
}

export interface Movie {
    id: number;
    title: string;
    poster_path?: string | null;
    backdrop_path?: string | null;
    vote_average: number;
    release_date?: string | null;
    overview?: string;
    vote_count?: number;
    popularity?: number;
    original_language?: string;
    original_title?: string;
}

export interface MoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export interface GenresResponse {
    genres: Genre[];
}