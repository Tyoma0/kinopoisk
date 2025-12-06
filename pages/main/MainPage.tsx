import {useMemo} from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import styles from './MainPage.module.css'
import { setQuery } from "../../features/currentQuerySlice.ts";

import {
    useGetNowPlayingQuery,
    useGetPopularFilmsQuery,
    useGetUpComingFilmsQuery,
    useGetRatedFilmsQuery
} from "../../sevices/KinopoiskApi.ts";

import { MovieBlock } from "./movieBlock/MovieBlock.tsx";
import type {AppDispatch, RootState} from "../../app/store.ts";

function MainPage() {
    type FilmCategory = 'popular' | 'top_rated' | 'upcoming' | 'now_playing';

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    // Берём query из Redux
    const query = useSelector((state: RootState) => state.currentQuery.query);

    // Создаём randomPage один раз при первом рендере
    const randomPage = useMemo(() => Math.floor(Math.random() * 5) + 1, []);

    // Получаем данные один раз
    const { data: popularData,  } = useGetPopularFilmsQuery(randomPage);
    const { data: ratedData, } = useGetRatedFilmsQuery(randomPage);
    const { data: upcomingData,  } = useGetUpComingFilmsQuery(randomPage);
    const { data: nowPlayingData,  } = useGetNowPlayingQuery(randomPage);

    // Общий статус загрузки


    // Мемоизация фильмов
    const bgFilm = useMemo(() => popularData?.results[0], [popularData]);
    const topFilms = useMemo(() => popularData?.results.slice(0, 6), [popularData]);
    const ratedFilms = useMemo(() => ratedData?.results.slice(0, 6), [ratedData]);
    const upcomingFilms = useMemo(() => upcomingData?.results.slice(0, 6), [upcomingData]);
    const nowPlayingFilms = useMemo(() => nowPlayingData?.results.slice(0, 6), [nowPlayingData]);

    const isSearchDisabled = !query.trim();

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !isSearchDisabled) {
            navigate(`/search?q=${encodeURIComponent(query.trim())}`);
            dispatch(setQuery(""));
        }
    };

    const handleSearch = () => {
        const trimmed = query.trim();
        if (isSearchDisabled) return;
        navigate(`/search?q=${encodeURIComponent(trimmed)}`);
        dispatch(setQuery(""))
    };

    const handleShowMore = (category: FilmCategory) => {
        navigate(`/search?${category}=true`);
    };

    return (
        <div style={{ width: '100%', color: 'white' }}>

            {/* Блок с фоновой картинкой */}
            <div className={styles.BlockImg}
                 style={{
                     backgroundImage: bgFilm
                         ? `url(https://image.tmdb.org/t/p/original${bgFilm.backdrop_path})`
                         : 'none'
                 }}
            >
                <div className={styles.darkOverlay} />

                <div className={styles.bannerContent}>
                    <h1 className={styles.bannerTitle}>TMDB</h1>


                    <div className={styles.searchBox}>
                        <input
                            type="text"
                            placeholder="Введите название фильма..."
                            value={query}
                            onChange={e => dispatch(setQuery(e.target.value))}
                            onKeyDown={handleKeyDown}
                            className={styles.searchInput}
                        />
                        <button
                            onClick={handleSearch}
                            disabled={isSearchDisabled}
                            className={styles.searchBtn}
                        >
                             Найти
                        </button>
                    </div>
                </div>
            </div>

            <MovieBlock title="Популярные фильмы" films={topFilms} category="popular" onShowMore={() => handleShowMore('popular')} />
            <MovieBlock title="Рейтинговые фильмы" films={ratedFilms} category="top_rated" onShowMore={() => handleShowMore('top_rated')} />
            <MovieBlock title="UpComing" films={upcomingFilms} category="upcoming" onShowMore={() => handleShowMore('upcoming')} />
            <MovieBlock title="Now Playing" films={nowPlayingFilms} category="now_playing" onShowMore={() => handleShowMore('now_playing')} />
        </div>
    );
}

export { MainPage };
