function truncateString(string,number){
    if (string.length > number){

        let truncatedString = string.slice(0,number) + "...";
        return truncatedString ;
    }
    else{
        return string;
    }

}

const result1 = truncateString("A-tisket a-tasket A green and yellow basket", 8);
console.log(result1);

const result2 = truncateString("Peter Piper picked a peck of pickled peppers", 11);
console.log(result2);

const result3 = truncateString("A-tisket a-tasket A green and yellow basket", "A-tisket a-tasket A green and yellow basket".length);
console.log(result3);

const result4 = truncateString("A-tisket a-tasket A green and yellow basket", "A-tisket a-tasket A green and yellow basket".length + 2);
console.log(result4);

const result5 = truncateString("A-", 1);
console.log(result5);

const result6 = truncateString("Absolutely Longer", 2);
console.log(result6);