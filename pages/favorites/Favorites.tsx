
import { useGetFavoritesQuery, type FavoriteMovie } from "../../sevices/KinopoiskApi";
import {
    Typography,
    Box,
    Container,
    CircularProgress
} from "@mui/material";
import { MovieCard } from "../../components/movieCard/MovieCard";

export function Favorites() {
    const { data: favorites, isLoading, error } = useGetFavoritesQuery();

    if (isLoading) {
        return (

                <Container sx={{ padding: "40px 20px", textAlign: "center" }}>
                    <CircularProgress size={60} sx={{ mb: 2 }} />
                    <Typography variant="h6">Загрузка избранных фильмов...</Typography>
                </Container>

        );
    }

    if (error) {
        return (

                <Container sx={{ padding: "40px 20px", textAlign: "center" }}>
                    <Typography variant="h5" color="error">
                        Ошибка загрузки избранных фильмов
                    </Typography>
                </Container>

        );
    }

    if (!favorites || favorites.length === 0) {
        return (

                <Container sx={{ padding: "40px 20px", textAlign: "center" }}>
                    <Typography variant="h3" gutterBottom>
                        Любимые фильмы
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ marginTop: "20px" }}>
                        У вас пока нет избранных фильмов. Добавьте их ❤️
                    </Typography>
                </Container>

        );
    }

    return (

            <Container sx={{ padding: "20px" }}>
                <Typography
                    variant="h3"
                    sx={{ marginBottom: "30px", textAlign: "center" }}
                >
                    Любимые фильмы ({favorites.length})
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                        gap: 3,
                        justifyContent: "center",
                    }}
                >
                    {favorites.map((film: FavoriteMovie) => (
                        <MovieCard key={film.id} movie={film} />
                    ))}
                </Box>
            </Container>

    );
}
