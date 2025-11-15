const form = document.querySelector('form');
// this usecase will give you empty
// const height = parseInt(document.querySelector('#height').value ) 

form.addEventListener('submit', function(e){
    e.preventDefault() 
      // wait for 1 min
 const height = parseInt(document.querySelector('#height').value )  //.To get values in input & paresInt is to convert input string value into integer
 const weight = parseInt(document.querySelector('#weight').value )
 const results = document.querySelector('#results')


 if(height === "" || height < 0 || isNaN(height)) {
    results.innerHTML = `${height}`;
 }else if(weight === "" || weight < 0 || isNaN(weight)) {
    results.innerHTML = `${weight}`;
 }else{
  const BMI =  (weight / ((height*height)/10000)).toFixed(2)
  // show the result
  let category = "";
    if (BMI < 18.6) {
      category = "Under Weight 😔";
    } else if (BMI >= 18.6 && BMI <= 24.9) {
      category = "Normal Range 😊";
    } else {
      category = "Over Weight 😟";
    }

    // Show result
    results.innerHTML = `<span>Your BMI is <strong>${BMI}</strong> (${category})</span>`;
  }
});
 

