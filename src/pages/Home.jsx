import MovieCard from "../components/MovieCard";


function Home() {
    const movies = [
        {id: 1, title: "john Wick", release_date: "2020"},
        {id: 2, title: "Avengers", release_date: "2019"},
        {id: 3, title: "The Matrix", release_date: "1999"}
    ]

    const handleSearch =() => {
        
    }


    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="Search for a movie..." className="search-input" />
                <button type="submit">Search</button>
            </form>



            <div className="movies-grid">
                {movies.map(movie => (<MovieCard movie={movie} key={movie.id}/>
                ))}
            </div>

        </div>
    );
}

export default Home;