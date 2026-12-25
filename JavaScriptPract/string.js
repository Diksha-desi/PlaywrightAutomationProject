//string:- A string is a sequence of characters used to represent text. 
// In JavaScript, strings are enclosed in single quotes (' '), double quotes (" "), or backticks (` `).
//  Strings can be manipulated using various methods and properties.
//length:- The length property of a string returns the number of characters in the string. 
// It is a read-only property that can be accessed using the dot notation or bracket notation.
let str="Hello World";
console.log(str.length)
//to upperCase:- The toUpperCase() method is used to convert a string to uppercase letters.
// It returns a new string with all the characters converted to uppercase.
let str1="Hello World";
console.log(str1.toUpperCase())
//to lowerCase:- The toLowerCase() method is used to convert a string to lowercase letters.
// It returns a new string with all the characters converted to lowercase.          
let str2="Hello World";
console.log(str2.toLowerCase())
//charAt:- The charAt() method is used to retrieve the character at a specified index in a string.
// It takes an index as an argument and returns the character at that index.
let str3="Hello World";
console.log(str3.charAt(0))//H
console.log(str3.charAt(6))//W 
//indexOf:- The indexOf() method is used to find the index of the first occurrence of a specified character or substring in a string.
// It takes a character or substring as an argument and returns the index of its first occurrence. 
// If the character or substring is not found, it returns -1.  
let str4="Hello World";
console.log(str4.indexOf('o'))//4
console.log(str4.indexOf('l'))//2
console.log(str4.indexOf('z'))//-1  

//slice:- The slice() method is used to extract a portion of a string and return it as a new string.
// It takes two arguments: the starting index (inclusive) and the ending index (exclusive). 
// If the ending index is not provided, it extracts till the end of the string.     
let str5="Hello World";
console.log(str5.slice(0,5))//Hello
console.log(str5.slice(6))//World   
//substring:- The substring() method is used to extract a portion of a string and return it as a new string.
// It takes two arguments: the starting index (inclusive) and the ending index (exclusive).
// If the ending index is not provided, it extracts till the end of the string. 
// The substring() method does not accept negative indices; if a negative index is provided, it is treated as 0.  
let str6="Hello World";
console.log(str6.substring(0,5))//Hello
console.log(str6.substring(6))//World   

//includes:- The includes() method is used to check if a string contains a specified character or substring.    
// It takes a character or substring as an argument and returns true if it is found in the string; otherwise, it returns false.
let str7="Hello World";
console.log(str7.includes('Hello'))//true
console.log(str7.includes('World'))//true
console.log(str7.includes('Diksha'))//false  

//startsWith:- The startsWith() method is used to check if a string starts with a specified character or substring.
// It takes a character or substring as an argument and returns true if the string starts with it; otherwise, it returns false.
let str8="Hello World";
console.log(str8.startsWith('Hello'))//true
console.log(str8.startsWith('World'))//false    

//endsWith:- The endsWith() method is used to check if a string ends with a specified character or substring.
// It takes a character or substring as an argument and returns true if the string ends with it; otherwise, it returns false.
let str9="Hello World";
console.log(str9.endsWith('World'))//true
console.log(str9.endsWith('Hello'))//false

//replace:- The replace() method is used to replace a specified character or substring in a string with another character or substring.
// It takes two arguments: the character or substring to be replaced and the new character or substring. 
// The replace() method returns a new string with the specified replacements; it does not modify the original string.
let str10="Hello World";
console.log(str10.replace('World','Diksha'))//Hello Diksha  

//replaceAll:- The replaceAll() method is used to replace all occurrences of a specified character or substring in a string with another character or substring.
// It takes two arguments: the character or substring to be replaced and the new character or substring. 
// The replaceAll() method returns a new string with all occurrences of the specified replacements; it does not modify the original string.
let str11="Hello World, Welcome to the World";
console.log(str11.replaceAll('World','Diksha'))//Hello Diksha, Welcome to the Diksha    
//trim:- The trim() method is used to remove whitespace characters from both ends of a string.
// It does not modify the original string; instead, it returns a new string with the whitespace removed.
let str12="   Hello World   ";
console.log(str12.trim())//Hello World  
//trimStart:- The trimStart() method is used to remove whitespace characters from the beginning of a string.
// It does not modify the original string; instead, it returns a new string with the whitespace removed from the start.
let str13="   Hello World   ";      
console.log(str13.trimStart())//Hello World
//trimEnd:- The trimEnd() method is used to remove whitespace characters from the end of a string.
// It does not modify the original string; instead, it returns a new string with the whitespace removed from the end.
let str14="   Hello World   ";      
console.log(str14.trimEnd())//Hello World

//split:- The split() method is used to split a string into an array of substrings based on a specified delimiter.
// It takes a delimiter as an argument and returns an array containing the substrings. 
// If the delimiter is not found in the string, the entire string is returned as a single element in the array.
let str15="Hello World";
console.log(str15.split(' '))//['Hello','World']    
//srting immutable:- Strings in JavaScript are immutable, which means that once a string is created, it cannot be changed.  
let str16="Hello World";
str16[0]='h'//it will not change the string
console.log(str16)//Hello World 

//multiple methods:- You can chain multiple string methods together to perform complex operations on strings.
let str17="   Hello World   ";
let result=str17.trim().toUpperCase().replace('WORLD','Diksha').split(' ')
console.log(result)//['HELLO','DIKSHA']
let str18=`Welcome 
JavascriptOS`
console.log(str18)