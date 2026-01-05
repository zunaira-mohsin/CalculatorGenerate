 function calculator(){
let FirstNum =  Number(document.getElementById("FirstNum").value)
let Operator= document.getElementById("Operator").value
let SecondNum= Number(document.getElementById("SecondNum").value)

 if (FirstNum === "" || Operator === "" || SecondNum === "") {
    document.getElementById("error").innerText = "Error : "+ "Please fill in all fields";
    return; 
  }
 if (Operator==="+"){
    result = FirstNum + SecondNum;
 }else if(Operator==="-"){
    result = FirstNum - SecondNum;  
 }else if(Operator==="/"){
    result = FirstNum / SecondNum
 }else if(Operator==="%"){
    result = FirstNum % SecondNum
 }else if(Operator==="*"){
    result = FirstNum * SecondNum
 }
document.getElementById("result").innerText = "Result : " + result;
}

 







