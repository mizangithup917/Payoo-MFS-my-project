// login button functionality

document.getElementById("loginButton").addEventListener("click",function(e){
  e.preventDefault()
  const mobileNumber = 1234567890
  const pinNumber = 1234

  const mobileNumberValue = document.getElementById("mobile_number").value
  const mobileNumberValueConverted = parseInt(mobileNumberValue)

  const pinNumberValue = document.getElementById("pin_Number").value
  const pinNumberValueConverted = parseInt(pinNumberValue)

  //for test- console.log(mobileNumberValueConverted,pinNumberValueConverted)

  if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber){
    window.location.href="./home.html"
  }
  else{
    // console.log("invalid Pin number")
    alert("invalid Pin number")
  }
})