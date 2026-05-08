function information() {
  alert('hello');
  var info = [];
  info.push('Sierra');
  info.push('Beverly');
  info.push('Neil');
  var ul = document.createElement('ul');
  for(var i = 0; i <= 2; i++) {
    var li = document.createElement('li');
    li.textContent = info[i];
    ul.appendChild(li);
  }
  document.getElementById('information').appendChild(ul);
}

function question(){
  var firstSentence = document.createElement('firstSentence');
  var firstSpace = document.createElement('firstSpace');
  firstSpace.textContent = '';
  firstSentence.textContent = 'New person: _________  [Add]' ;
  firstSpace.appendChild(firstSentence);
  document.getElementById('question-1').appendChild(firstSpace);
  information();
}