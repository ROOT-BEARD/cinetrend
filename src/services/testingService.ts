import type { NewSearch, NewMovie } from "../types/database";
import { movieService } from "./movieService";

//the max number of arguments for most feilds
const MAX:number = 2;
/**
 * the search page does not allow users to type any genre or rating,
 * instead, there is a fixed list of options, hence, if searches function
 * correctly with the given options, those fileds are correct
 */

const ratingOptions = [
    "G",
    "PG",
    "PG-13",
    "R",
    "TV-Y",
    "TV-Y7",
    "TV-PG",
    "TV-14",
    "TV-MA",
];

const genreOptions = [
    "Action & Adventure",
    "Anime Features",
    "Anime Series",
    "British TV Shows",
    "Children & Family Movies",
    "Classic & Cult TV",
    "Classic Movies",
    "Comedies",
    "Crime TV Shows",
    "Cult Movies",
    "Documentaries",
    "Docuseries",
    "Dramas",
    "Faith & Spirituality",
    "Horror Movies",
    "Independent Movies",
    "International Movies",
    "International TV Shows",
    "Kids' TV",
    "Korean TV Shows",
    "LGBTQ Movies",
    "Movies",
    "Music & Musicals",
    "Reality TV",
    "Romantic Movies",
    "Romantic TV Shows",
    "Sci-Fi & Fantasy",
    "Science & Nature TV",
    "Spanish-Language TV Shows",
    "Sports Movies",
    "Stand-Up Comedy",
    "Stand-Up Comedy & Talk Shows",
    "TV Action & Adventure",
    "TV Comedies",
    "TV Dramas",
    "TV Horror",
    "TV Mysteries",
    "TV Sci-Fi & Fantasy",
    "TV Shows",
    "TV Thrillers",
    "Teen TV Shows",
    "Thrillers",
];

const countryOptions = [
    "Algeria",
    "Argentina",
    "Australia",
    "Austria",
    "Belgium",
    "Brazil",
    "Bulgaria",
    "Burkina Faso",
    "Canada",
    "China",
    "Colombia",
    "Czech Republic",
    "Denmark",
    "Egypt",
    "Ethiopia",
    "Finland",
    "France",
    "Germany",
    "Ghana",
    "Greece",
    "Hong Kong",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Ireland",
    "Israel",
    "Italy",
    "Japan",
    "Jordan",
    "Kuwait",
    "Lebanon",
    "Malaysia",
    "Mauritius",
    "Mexico",
    "Nepal",
    "Netherlands",
    "New Zealand",
    "Nigeria",
    "Norway",
    "Philippines",
    "Poland",
    "Qatar",
    "Romania",
    "Russia",
    "Saudi Arabia",
    "Singapore",
    "South Africa",
    "South Korea",
    "Spain",
    "Sweden",
    "Switzerland",
    "Syria",
    "Taiwan",
    "Thailand",
    "Turkey",
    "United Arab Emirates",
    "United Kingdom",
    "United States",
    "Venezuela",
    "Vietnam",
];

const castOptions = [
    "Zoe Saldaña",
    "Scarlett Johansson",
    "Chris Pratt",
    "Samuel L. Jackson",
    "Robert Downey Jr.",
    "Tom Holland",
    "Tom Cruise",
    "Chris Hemsworth",
    "Tom Hanks",
    "Vin Diesel",
    "Dwayne Johnson",
    "Chris Evans",
    "Bradley Cooper",
    "Johnny Depp",
    "Mark Ruffalo",
    "Emma Watson",
    "Dave Bautista",
    "Will\n Smith",
    "Daniel Radcliffe",
    "       Steve Carell   ",
    "Jack Black      ",
    "      Sam Worthington",
    "   ",
    "",
    "\n",
    "",
    "\t",
    "\b",
    null,
    "s".repeat(500),
];

const directorOptions = [
    "Steven Spielberg",
    "Walt Disney",
    "Alfred Hitchcock",
    "George Lucas",
    "Martin Scorsese",
    "Tim Burton",
    "Ron Howard",
    "Quentin Tarantino",
    " James Cameron  ",
    "Spike Lee   ",
    "           Christopher Nolan",
    "   ",
    "",
    "\n",
    "",
    "\t",
    "\b",
    null,
    "s".repeat(500),
];

const titleOptions = [
    "man",
    "WomEn",
    "super",
    "power",
    "kung-fu",
    "the",
    "that",
    "wild\n Dog",
    "Tell",
    "Me",
    "WorlD",
    "free",
    "play",
    "  miss",
    "  hero      ",
    "   ",
    "",
    "\n",
    "",
    "\t",
    "\b",
    null,
    "s".repeat(500),
];

const descriptionKeywordOptions = [
    "when",
    "fire",
    "water",
    "end",
    "of",
    "all",
    "we know",
    "when a lost",
    "for the first",
    "  miss",
    "  hero      ",
    "   ",
    "",
    "\n",
    "",
    "\t",
    "\b",
    null,
    "s".repeat(500),
];
//used to check if filed should be blank, true if yes false if no
function leaveBlank():boolean{
    const num:number = getRandomInteger(0, 10);
    if(num <= 7){
        return true;
    }else{
        return false;
    }  
}
//chance of returing true for or search or false for and
function orSearch():boolean{
    const num:number = getRandomInteger(0, 10);
    if(num <= 4){
        return true;
    }else{
        return false;
    }  
}

//gets a randome integer within a range minNumber-maxNumber
function getRandomInteger(minNumber:number, maxNumber:number):number{
    const min = Math.ceil(minNumber);
    const max = Math.floor(maxNumber);
    return Math.round(Math.random() * (max - min) + min);
}

//gets random ratings to search for
function getRandomRatings():string|null{
    if(leaveBlank()) return null;

    //get a random amount for the number of ratings
    const length = getRandomInteger(0, MAX);
    const ratings: Map<string, number> = new Map();
    //loop for the random length, add the rating 
    for(let i = 0; i < length;){
        let currentRating:string = ratingOptions.at(getRandomInteger(0, ratingOptions.length - 1)) ?? "";;
        //loop until it gets a unqie rating that is not already in ratings
        if(!ratings.has(currentRating)){
            ratings.set(currentRating, 1);
            i++;
        }
    }
    // create an array and push each element in the ratings map to it
    let finalStringArray = [];
    for(const [rating] of ratings){
            finalStringArray.push(rating);
    }
    //return the final ratings array joined with ',' to give a single string list
    return finalStringArray.join(",") ?? "";
}
//generates a random year betwen 1990 and 2027, returns it as a string
function getRandomYear():string|null{
    if(leaveBlank()) return null;
    //use or search for change
    const num = getRandomInteger(0, 3);
    switch(num){
        case 1:
            return getRandomInteger(1990, 2027).toString();
            break;
        case 2:
            return getRandomInteger(-100, 2300).toString();
            break;
        case 3:
            return "string";
            break;
        default:
            return "null";
    }
}
//geneates a random country string, seperating countries by ","
function getRandomCountries():string|null{
    if(leaveBlank()) return null;
    //get a random amount for the number of countries
    const length = getRandomInteger(0, MAX);
    const countries: Map<string, number> = new Map();
    //loop for the random length, add the country 
    for(let i = 0; i < length;){
        let currentCountry:string = countryOptions.at(getRandomInteger(0, countryOptions.length - 1)) ?? "";
        //loop until it gets a unqie country that is not already in countries
        if(!countries.has(currentCountry)){
            countries.set(currentCountry, 1);
            i++;
        }
    }
    // create an array and push each element in the countries map to it
    let finalStringArray = [];
    for(const [country] of countries){
            finalStringArray.push(country);
    }
    //return the final ratings array joined with ',' to give a single string list
    return finalStringArray.join(",") ?? "";
}

//geneates a random genre string, seperating genres by ","
function getRandomGenres():string|null{
    if(leaveBlank()) return null;
    //get a random amount for the number of genres
    const length = getRandomInteger(0, MAX);
    const genres: Map<string, number> = new Map();
    //loop for the random length, add the country 
    for(let i = 0; i < length;){
        let currentCountry:string = genreOptions.at(getRandomInteger(0, genreOptions.length - 1)) ?? "";
        //loop until it gets a unqie country that is not already in genres
        if(!genres.has(currentCountry)){
            genres.set(currentCountry, 1);
            i++;
        }
    }
    // create an array and push each element in the genres map to it
    let finalStringArray = [];
    for(const [genre] of genres){
            finalStringArray.push(genre);
    }
    //return the final genre array joined with ',' to give a single string list
    return finalStringArray.join(",") ?? "";
}
//geneates a random cast string, seperating actors by ","
function getRandomCast():string|null{
    if(leaveBlank()) return null;
    //get a random amount for the number of actors
    const length = getRandomInteger(0, MAX);
    const actors: Map<string, number> = new Map();
    //loop for the random length, add the country 
    for(let i = 0; i < length;){
        let currentActor:string = castOptions.at(getRandomInteger(0, castOptions.length - 1)) ?? "";
        //loop until it gets a unqie country that is not already in actors
        if(!actors.has(currentActor)){
            actors.set(currentActor, 1);
            i++;
        }
    }
    // create an array and push each element in the actors map to it
    let finalStringArray = [];
    for(const [actor] of actors){
            finalStringArray.push(actor);
    }
    //return the final actor array joined with ',' to give a single string list
    return finalStringArray.join(",") ?? "";
}
//geneates a random director string, seperating directors by ","
function getRandomDirectors():string|null{
    if(leaveBlank()) return null;
    //get a random amount for the number of directors
    const length = getRandomInteger(0, MAX);
    const directors: Map<string, number> = new Map();
    //loop for the random length, add the country 
    for(let i = 0; i < length;){
        let currentDirector:string = directorOptions.at(getRandomInteger(0, directorOptions.length - 1)) ?? "";
        //loop until it gets a unqie country that is not already in directors
        if(!directors.has(currentDirector)){
            directors.set(currentDirector, 1);
            i++;
        }
    }
    // create an array and push each element in the directors map to it
    let finalStringArray = [];
    for(const [director] of directors){
            finalStringArray.push(director);
    }
    //return the final director array joined with ',' to give a single string list
    return finalStringArray.join(",") ?? "";
}
//geneates a random title string
function getRandomTitle():string|null{
    if(leaveBlank()) return null;
    //get a random amount for the number of keywords
    const length = getRandomInteger(0, 1);
    const keywords: Map<string, number> = new Map();
    //loop for the random length, add the country 
    for(let i = 0; i < length;){
        let currentKeyword:string = titleOptions.at(getRandomInteger(0, titleOptions.length - 1)) ?? "";
        //loop until it gets a unqie country that is not already in keywords
        if(!keywords.has(currentKeyword)){
            keywords.set(currentKeyword, 1);
            i++;
        }
    }
    // create an array and push each element in the keywords map to it
    let finalStringArray = [];
    for(const [keyword] of keywords){
            finalStringArray.push(keyword);
    }
    //return the final keyword array joined with ' ' to give a single string
    return finalStringArray.join(" ") ?? "";
}
//geneates a random keyword string, seperating keywords by ","
function getRandomKeywords():string{
    if(leaveBlank()) return "";
    //get a random amount for the number of keywords
    const length = getRandomInteger(0, MAX);
    const keywords: Map<string, number> = new Map();
    //loop for the random length, add the keyword 
    for(let i = 0; i < length;){
        let currentKeyword:string = descriptionKeywordOptions.at(getRandomInteger(0, descriptionKeywordOptions.length - 1)) ?? "";
        //loop until it gets a unqie country that is not already in keywords
        if(!keywords.has(currentKeyword)){
            keywords.set(currentKeyword, 1);
            i++;
        }
    }
    // create an array and push each element in the keywords map to it
    let finalStringArray = [];
    for(const [keyword] of keywords){
            finalStringArray.push(keyword);
    }
    //return the final director array joined with ',' to give a single string list
    return finalStringArray.join(",") ?? "";
}

function checkYear(movies:NewMovie[], year:string|null){
    if(year == null || movies.length <= 0 || !parseInt(year)){
        console.log("YEAR TEST SCORE: 100%");
        return
    };
    let score = movies.length;
    for(const movie of movies){
        if(movie.release_year != year){
            score -= 1;
        }
    }
    console.log("YEAR TEST SCORE: " +  (score / movies.length) * 100 + "%");
}

function checkTitle(movies:NewMovie[], title:string|null){
    if(title == null || movies.length <= 0){
        console.log("TITLE TEST SCORE: 100%");
        return
    };
    let score = movies.length;
    for(const movie of movies){
        if(!movie.title.toLowerCase().includes(title.toLowerCase())){
            score -= 1;
        }
    }
    console.log("TITLE TEST SCORE: " +  (score / movies.length) * 100 + "%");
}

//checks to ensure all passed in movies macth genre query
function checkGenres(movies:NewMovie[], genres:string|null, orSearch:boolean){
    //if there are no passed in genres or movies, retun
    if(genres == null || movies.length <= 0){
        console.log("GENRE TEST SCORE: 100%")
        return;
    }
    //get a score which is the count of movies by defult
    let score = movies.length;
    //split the genres into an array
    const genreList:string[] = genres.split(",");

    // checks if it is an or search or not
    if(orSearch){
        //loops for each movie
        for(const movie of movies){
            //found is false by defult
            let found = false;
            //loop for each genre
            for(const genre of genreList){
                //if the movie list_in(aka genres) includes the current genre, mark found as true
                if(movie.listed_in?.toLowerCase().includes(genre.toLowerCase())){
                    found = true;
                    break;
                }
            }
            //if no match was found subtract from the score
            if(!found) score--;
        }
    }else{
        //makes sure that each movie contains all genres
        for(const movie of movies){
            for(const genre of genreList){
                //if a movie is missing any genre, subtract from score, and break 
                if(!movie.listed_in?.toLowerCase().includes(genre.toLowerCase())){
                    score--;
                    break;   
                }
            }
        }
    }
    //log the score result
    console.log("GENRE TEST SCORE: " +  (score / movies.length) * 100 + "%");
}

//checks to ensure all passed in movies macth director query
function checkDirectors(movies:NewMovie[], directors:string|null, orSearch:boolean){
    //if there are no passed in directors or movies, retun
    if(directors == null || movies.length <= 0){
        console.log("DIRECTOR TEST SCORE: 100%")
        return;
    }
    //get a score which is the count of movies by defult
    let score = movies.length;
    //split the directors into an array
    const directorList:string[] = directors.split(",").map((d)=>d.trim().toLocaleLowerCase()).filter(Boolean) ?? [];

    if(directorList.length == 0){
        console.log("DIRECTOR TEST SCORE: 100%")
        return;
    }

    // checks if it is an or search or not
    if(orSearch){
        //loops for each movie
        for(const movie of movies){
            //boolean false by default
            let found:Boolean = false;
            //get a list of the directors in the movie
            const movieList = movie.director?.split(",").map((d)=>d.trim().toLowerCase()).filter(Boolean) ?? [];
            //checks to see if any director in the qeury if present, marks true and breaks if so
            for(const director of directorList){
                if(movieList.includes(director)){
                    found = true;
                    break;
                }
            }
            //unless it was found, decress the score
            if(!found) score--;
        }
    }else{
        //loops for each movie
        for(const movie of movies){
            //get a list of the directors in the movie
            const movieList = movie.director?.split(",").map((d)=>d.trim().toLowerCase()).filter(Boolean) ?? [];
            //works almops the same, however it loops through director, and if it is not present in the movie list, subytract from score and break
            for(const director of directorList){
                if(!movieList.includes(director)){
                    score--;
                    break;
                }
            }
        }
    }
    //log the score result
    console.log("DIRECTOR TEST SCORE: " +  (score / movies.length) * 100 + "%");
}
//checks to ensure all passed in movies macth cast query
function checkCast(movies:NewMovie[], cast:string|null, orSearch:boolean){
    //if there are no passed in cast or movies, retun
    if(cast == null || movies.length <= 0){
        console.log("CAST TEST SCORE: 100%")
        return;
    }
    //get a score which is the count of movies by defult
    let score = movies.length;
    //split the cast into an array
    const castList:string[] = cast.split(",").map((d)=>d.trim().toLowerCase()).filter(Boolean) ?? [];
    if(castList.length == 0){
        console.log("CAST TEST SCORE: 100%")
        return;
    }

    // checks if it is an or search or not
    if(orSearch){
        //loops for each movie
        for(const movie of movies){
            //boolean false by default
            let found:Boolean = false;
            //get a list of the actors in the movie
            const movieList = movie.cast?.split(",").map((d)=>d.trim().toLowerCase()).filter(Boolean) ?? [];
            //checks to see if any actor in the qeury if present, marks true and breaks if so
            for(const actor of castList){
                if(movieList.includes(actor)){
                    found = true;
                    break;
                }
            }
            //unless it was found, decress the score
            if(!found) score--;
        }
    }else{
        //makes sure that each movie contains all cast
        for(const movie of movies){
            //almost do the same, however, if there is any actor not in the query break adn subtract from score
            const movieList = movie.cast?.split(",").map((d)=>d.trim().toLowerCase()).filter(Boolean) ?? [];
            for(const actor of castList){
                if(!movieList.includes(actor)){
                    score--;
                    break;
                }
            }
        }
    }
    //log the score result
    console.log("CAST TEST SCORE: " +  (score / movies.length) * 100 + "%");
}
//checks to ensure all passed in movies macth country query
function checkCountries(movies:NewMovie[], countries:string|null, orSearch:boolean){
    //if there are no passed in country or movies, retun
    if(countries == null || movies.length <= 0){
        console.log("COUNTRY TEST SCORE: 100%")
        return;
    }
    //get a score which is the count of movies by defult
    let score = movies.length;
    //split the countries into an array
    const countryList:string[] = countries.split(",").map((d)=>d.trim()).filter(Boolean) ?? [];

    // checks if it is an or search or not
    if(orSearch){
        //loops for each movie
        for(const movie of movies){
            //found is false by defult
            let found = false;
            //loop for each cast
            for(const country of countryList){
                //if the movie cast includes the current cast, mark found as true
                if(movie.country && movie.country.toLowerCase().includes(country.toLowerCase())){
                    found = true;
                    break;
                }
            }
            //if no match was found subtract from the score
            if(!found) score--;
        }
    }else{
        //makes sure that each movie contains all cast
        for(const movie of movies){
            for(const country of countryList){
                //if a movie is missing any genre, subtract from score, and break 
                if(movie.country && !movie.country.toLowerCase().includes(country.toLowerCase())){
                    score--;
                    break;   
                }
            }
        }
    }
    //log the score result
    console.log("COUNTRY TEST SCORE: " +  (score / movies.length) * 100 + "%");
}
//checks to ensure all passed in movies macth keyword query
function checkKeywords(movies:NewMovie[], keywords:string|null){
    //if there are no passed in keyword or movies, retun
    if(keywords == null || movies.length <= 0){
        console.log("KEYWORD TEST SCORE: 100%")
        return;
    }
    //get a score which is the count of movies by defult
    let score = movies.length;
    //split the countries into an array
    const keywordList:string[] = keywords.split(",").map((k)=>k.trim()).filter(Boolean) ?? [];
    if(keywordList.length == 0){
        console.log("KEYWORD TEST SCORE: 100%")
        return;
    }

    //loops for each movie
    for(const movie of movies){
        //found is false by defult
        let found = false;
        //loop for each cast
        for(const keyword of keywordList){
            //if the movie cast includes the current cast, mark found as true
            if(movie.description?.toLowerCase().includes(keyword.toLowerCase())){
                found = true;
                break;
            }
        }
        //if no match was found subtract from the score
        if(!found) score--;
    }
    //log the score result
    console.log("KEYWORD TEST SCORE: " +  (score / movies.length) * 100 + "%");
}
//checks to ensure all passed in movies macth ratings query
function checkRatings(movies:NewMovie[], ratings:string|null){
    //if there are no passed in rating or movies, return
    if(ratings == null || movies.length <= 0){
        console.log("RATINGS TEST SCORE: 100%")
        return;
    }
    //get a score which is the count of movies by defult
    let score = movies.length;
    //split the countries into an array
    const ratingList:string[] = ratings.split(",");
    if(ratingList.length === 0)
    //loops for each movie
    for(const movie of movies){
        //found is false by defult
        let found = false;
        //loop for each cast
        for(const rating of ratingList){
            //if the movie cast includes the current cast, mark found as true
            if(movie.rating?.toLowerCase().includes(rating.toLowerCase())){
                found = true;
                break;
            }
        }
        //if no match was found subtract from the score
        if(!found) score--;
    }
    //log the score result
    console.log("RATING TEST SCORE: " +  (score / movies.length) * 100 + "%");
}

async function getMovies(search:NewSearch, keywords:string, genreOr:boolean, directorOr:boolean, castOr:boolean, countryOr:boolean):Promise<NewMovie[]>{
    //setting the page size to 10000 ensures that it includes the full media table
    //the boolean for and search is the opposite of the passed in or searches
    const movieList = await movieService.getMoviesByString(search, 1, 1000, !genreOr, !countryOr, !directorOr, !castOr, keywords);
    return movieList;
}

//create a random search, and veryify it
export async function getRandomSearch(){
    //get all the randome search fileds
    const title:string|null = getRandomTitle();
    const year:string|null = getRandomYear();
    const cast:string|null = getRandomCast();
    const directors:string|null = getRandomDirectors();
    const genres:string|null = getRandomGenres();
    const countries:string|null = getRandomCountries();
    const keywords:string|null = getRandomKeywords();
    const ratings:string|null = getRandomRatings();
    //display the search query
    console.log("\n-----| SEARCH QUERY |------"
    + "\nTitle: " + title
    + "\nYear: " + year
    + "\nCast: " + cast
    + "\nDirectors: " + directors
    + "\nGenres: " + genres
    + "\nCountries: " + countries
    + "\nDescription Keywords: " + keywords
    + "\nRatings: " + ratings);
    //create the search varibale
    const search: NewSearch = {
        uid: null,
        search_query: title,
        director: directors,
        cast_query: cast,
        genre: genres,
        type: "All",
        rating: ratings,
        country: countries,
        release_year: Number(year)
    }
    
    //orSearch booleans
    const genreOr = orSearch();
    const directorOr = orSearch();
    const castOr = orSearch();
    const countryOr = orSearch();

    //search for and display movies
    const data = await getMovies(search, keywords, genreOr, directorOr, castOr, countryOr);
    console.log(data + "\n------FOUND MOVIES------\n");
    for(const movie of data){
        console.log("MOVIE:" + movie.title.toString());
    }

    //run tests for each filed
    checkYear(data, year);
    checkTitle(data, title);
    checkGenres(data, genres, genreOr);
    checkDirectors(data, directors, directorOr);
    checkCast(data, cast, castOr);
    checkCountries(data, countries, countryOr);
    checkKeywords(data, keywords);
    checkRatings(data, ratings);
}