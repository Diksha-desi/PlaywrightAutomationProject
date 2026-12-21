/**
 *  if , if else,    ladder else if , nested else if, switch case 
 */

// WAP to check a number is positive number 

    let a=10
     if(a>0)  // condition 
     {
        console.log(a,': is positive number ')
     }

// WAP to check a number is negative 

  let b=-10
   if(b<0)
   {
    console.log(b,': is negative number')
   }

// WAP to check a number is divisible by 4 
   let c=20
   if(c%4==0)
   {
    console.log(c,': divisible by 4')
   }

// WAP to check a number is even number 
   let d=21
   if(d%2==0)
   {
     console.log('d : is even number ')
   }


   // if else 

    // WAP to check a number is  even or odd number 

    let e=21
    if(e%2==0)
    {
         console.log('even number ')
    }else
    {
         console.log('odd number ')
    }

    // WAP to check 40 is divisble by 4 and 5 
     
      let f=10 
      if(f%4==0 && f%5==0)
      {
         console.log('f is divisible by 4 and 5 ')
      }
      else
      {
         console.log('f  is not divisible by 4 and 5')
      }

      // WAP to check  a person is adult or minor 

      // let age=18

      // if(age>=18)
      // {
      //   console.log('adult')
      // }else
      // {
      //    console.log('mninor')
      // }

      // // ladder else if 

      //  let marks=30

      //  if(marks>=90)
      //  {
      //    console.log('Grade  A ')
      //  }
      //  else if(marks>=70)
      //  {
      //    console.log('Grade B')
      //  }
      //   else if(marks>=50)
      //   {
      //       console.log('Grade C')
      //   }
      //   else{
      //        console.log('Fail')
      //   }

        //nested else if
        let marks = 70
        if(marks>=40){        
         if (marks >= 90) {
            console.log('Grade A')
        }
        else if(marks>=70){
         console.log('Grade B')
        }
        else if(marks>=50){
         console.log('Grade C')
        }
        else{
         console.log('Average Marks')
        }}
        else{
         console.log('Fail')
        }
