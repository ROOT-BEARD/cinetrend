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

//gets a randome integer within a range minNumber-maxNumber
function getRandomInteger(minNumber:number, maxNumber:number):number{
    const min = Math.ceil(minNumber);
    const max = Math.floor(maxNumber);
    return Math.random() * (min - max) + min;
}

//gets random ratings to search for
function getRandomRating():String{
    const length = getRandomInteger(1, 4);
    const ratings: Map<String, number> = new Map();
    for(let i = 0; i < length; i++){
        let currentRating:String = ratingOptions.at(getRandomInteger(0, ratingOptions.length - 1)) ?? "";
        if(!ratings.has(currentRating)){
            ratings.set(currentRating, 1);
        }
    }
    let finalStringArray = [];
    for(const [rating] of ratings){
            finalStringArray.push(rating);
    }
    return finalStringArray.join(",") ?? "";
}

export function getRandomSearch():void{
    console.log(getRandomRating().toString());
}