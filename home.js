document.getElementById("add_money_btn").addEventListener("click", function(e){
  e.preventDefault()
  console.log("add money btn clicked")
  const bank = document.getElementById("add_bank").value
  const accountNumber = document.getElementById("add_account_number").value

  const addAmount =parseInt(document.getElementById("add_amount").value)

  const addPinNumber = document.getElementById("add_pin_number").value

  console.log(bank, accountNumber, addAmount, addPinNumber)
})