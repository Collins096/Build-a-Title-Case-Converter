function titleCase(str) {
    let words = str.toLowerCase().split(" ");
    let result = [];
  
    for (let i = 0; i < words.length; i++) {
      let word = words[i];
      let titleWord = word[0].toUpperCase() + word.slice(1);
      result.push(titleWord);
    }
  
    return result.join(" ");
  }
  
  // Example tests
  console.log(titleCase("I'm a little tea pot"));
  // I'm A Little Tea Pot
  
  console.log(titleCase("sHoRt AnD sToUt"));
  // Short And Stout
  
  console.log(titleCase("HERE IS MY HANDLE HERE IS MY SPOUT"));
  // Here Is My Handle Here Is My Spout