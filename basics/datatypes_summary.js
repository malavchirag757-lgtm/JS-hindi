// primitive
// 7 types : strings,number,boolean,null,undefined,bigint,symbol

//reference(non primitive)
//array,object,function

const heros=["ironman","cap america"]
 let obj={
    name:"chirag",
    age:21,
 }

 const myfunciotn=function(){
    console.log("hello wolrd");
 }

 // stack(primitive), heap(non-primitive)

 let myyoutubename ="chiragggggg"
 let anothername= myyoutubename
 anothername="krishna"
 console.log(myyoutubename)
 console.log(anothername)

 let userone={
    email:"user@google.com",
    upi:"user@kbl",
 }
 let usertwo= userone

 usertwo.email="useramazon@gmail.com"
 console.log(userone.email)
  console.log(usertwo.email)