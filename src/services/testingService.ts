import { movieService } from "./movieService";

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


//gets a randome integer within a range minNumber-maxNumber
function getRandomInteger(minNumber:number, maxNumber:number):number{
    const min = Math.ceil(minNumber);
    const max = Math.floor(maxNumber);
    return Math.round(Math.random() * (max - min) + min);
}

//gets random ratings to search for
function getRandomRatings():String{
    //get a random amount for the number of ratings
    const length = getRandomInteger(0, 3);
    const ratings: Map<String, number> = new Map();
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
function getRandomYear():String{
    let useYear:number = getRandomInteger(0,1);
    if(useYear == 0){
        return "";
    } 
    return getRandomInteger(1990, 2027).toString();
}
//geneates a random country string, seperating countries by ","
function getRandomCountries():String{
    //get a random amount for the number of countries
    const length = getRandomInteger(0, 3);
    const countries: Map<String, number> = new Map();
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
function getRandomGenres():String{
    //get a random amount for the number of genres
    const length = getRandomInteger(0, 3);
    const genres: Map<String, number> = new Map();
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

export function getRandomSearch():void{
    console.log(getRandomRatings().toString(), getRandomYear());
    console.log(getRandomCountries().toString(), getRandomGenres().toString());
}