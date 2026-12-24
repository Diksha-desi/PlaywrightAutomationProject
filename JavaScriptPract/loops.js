/*Loops:- It is used to perform repetative tasks
for, while,do while
*/
//WAP to print the munber form 1 to 10
//for(initialize;condition;increment/decrement)
let i;
for (i=1;i<=10;i++){
    console.log(i)
    
}
//WAP to print the number from 20 to 25
let j;
for (j=20;j<=25;j++){
    console.log(j)
}

//WAP tp print the number from 30 to 25
let k;
for(k=30;k>=25;k--){
    console.log(k,'The number from 30 to 25')
}

//WAP to print the number from 20 to 40 and it should be divisible by 4
let d;
for(d=20;d<=40;d++){
    if(d%4==0){
        console.log(d,'the number is divisble by 4')
    }
}

//WAP to print the number form 30 to 60 and is divisible by 4 and 5
let e;
for(e=30;e<=60;e++){
    if (e%4==0 && e%5==0){
        console.log(e,'e is divisbile by 4 and 5')
    }
}

//break keyword:- It is used to terminate the loop
//i=5
for(let i=1;i<=5;i++)
{
if(i==5){
    break;

}
console.log(i);
}

//continue keyword:- It is used to skip the current iteration of the loop and move to the next iteration
for (let i=1;i<=10;i++){
    if(i==5 ||i==7 ||i==9){
        continue;
    }
    console.log(i,'the number is not 5,7,9')
}

//while
//WAP to print the number from 10 to 20 using while loop
let m=10;
while(m<=20){
    console.log(m,'the number from 10 to 20')
    m++;
}

//do while
//WAP to print number between 20 to 40 using do while loop
let n=20;
do{
    console.log(n,'the number from 20 to 40')
    n++;
}
while(n<=40)
