var alphabet = [
    'A','B','C','D','E','F','G','H','I','J','K','L','M',
    'N','O','P','Q','R','S','T','U','V','W','X','Y','Z',
    'a','b','c','d','e','f','g','h','i','j','k','l','m',
    'n','o','p','q','r','s','t','u','v','w','x','y','z'
  ];
  
  var alphabetText = '';
  var i = 0;
  while (i < alphabet.length) {
      alphabetText = alphabetText + alphabet[i] + ' ';
      i = i + 1;
  }
  document.getElementById('alphabet').innerText = alphabetText.trim();
  
  function rot13(text) {
      var result = '';
      var j = 0;
      while (j < text.length) {
          var ch = text[j];
          var found = false;
          var k = 0;
          while (k < alphabet.length) {
              if (alphabet[k] === ch) {
                  var isUpper = k < 26;
                  var base = isUpper ? 0 : 26;
                  var pos = k - base;
                  var newPos = (pos + 13) % 26 + base;
                  result = result + alphabet[newPos];
                  found = true;
                  break;
              }
              k = k + 1;
          }
          if (!found) {
              result = result + ch;
          }
          j = j + 1;
      }
      return result;
  }
  
  var input = document.getElementById('input');
  var output = document.getElementById('output');
  
  input.addEventListener('input', function() {
      output.innerText = rot13(input.innerText);
  });
  