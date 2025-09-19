
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }



let oquvchilar = [12,6,77,11,40,27,99,82,53,66,21];

let juft = [];
let toq = [];

for (let index = 0; index < oquvchilar.length; index++){
    if(oquvchilar[index] % 2 == 0){
        juft.push(oquvchilar[index])
    }else{
        toq.push(oquvchilar[index])
    }
}

console.log(oquvchilar, "boshlanishdagi array");
console.log(juft, "juft sonlarga ajratilgan array");
console.log(toq, "toq sonlarga ajratilgan array");





// const userPassword = +prompt("parol kiriting")
// const userLogin = +prompt("Loginingizni kiriting")

// const oquvchilar =[
//     {
//         ismi:"Ismoil",
//         parol:123,
//         login:321,
//     },
//     {
//         ismi:"Said",
//         parol:565,
//         login:977,
//     },
//     {
//         ismi:"Bois",
//         parol:325,
//         login:343,
//     },
//     {
//         ismi:"hayot",
//         parol:900,
//         login:702,
//     }
// ]

// for(let index = 0; index < oquvchilar.length; index++){
//     if(userPassword == oquvchilar[index].parol && userLogin == oquvchilar[index].login){
//         alert(`xush kelibsan ${oquvchilar[index].ismi}`);
//     }else if(userPassword == 0 || userLogin == 0){
//         alert(`Login va Parol kiriting`);
//     }else{
//         alert(`Login yoki Parol xato tekshiring`);
//     }
// }
