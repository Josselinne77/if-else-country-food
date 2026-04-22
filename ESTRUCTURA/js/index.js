function checkCountry() {
  let country = document.getElementById("countryInput").value
                  .trim()
                  .toLowerCase();

  let result = "";

  if (country === "guatemala") {
    result = "The typical food from Guatemala are: tamales";
  } 
  else if (country === "el salvador") {
    result = "The typical food from El Salvador are. pupusas";
  } 
  else if (country === "costa rica") {
    result = "The typical food from Costa Rica are: gallo pinto";
  } 
  else if (country === "nicaragua") {
    result = "The typical food from Nicaragua are: platanos";
  } 
  else if (country === "honduras") {
    result = "The typical food from Honduras are: rice and beans";
  } 
  else {
    result = "That country is not in the list";
  }

  document.getElementById("result").textContent = result;
}