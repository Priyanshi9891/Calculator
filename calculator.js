let string = "";
 const btnall = document.querySelectorAll(".button");
 const inputBox = document.querySelector("#input");
 btnall.forEach(btn =>{
     btn.addEventListener("click" ,()=>{
        let element = btn.textContent;   //textcontent use to add the text of button in input box (if we use value in place of textcontent then "value" attribute must present in button)
        if(element === "="){
            equal();
        }
        else if(element ==="AC"){
            clear();
        }else if( element ==="<-"){
            backspace();
        }
        else{
            string += element;
            inputBox.value =string                  //inputBox.value is to add value to input box
        }
    });
 });
 //equal to function
  function equal(){
    string = eval(string);
    inputBox.value = string;
  }
  //function of clear 
  function clear(){
    string ="";
    inputBox.value ="";
  }
 //function for backspace
 function backspace(){
    // Remove last character from string
    string = string.slice(0, -1);

    // Update input box
    inputBox.value = string;
 }
 
    
 
 
 
