//함수를 변수에 할당
//변수에 할당된 함수를 호출.

//함수를 변수에 할당

var aaa = 1;
function addAaa() {
  var bbb = 2;
  aaa++;
  console.log(aaa);
}

addAaa();
console.log(aaa);
//console.log(bbb);// error

function print() {
  var num = 1;

  if (num > 0) {
    num = 2;
  }

  console.log(num);
}

function print2() {
  var num1 = 10;

  if (num1 > 0) {
    var num2 = 100;
    console.log(num1);
    console.log(num2);
  }

  console.log(num1);
  console.log(num2);
}

function print3() {
  console.log("!!!", num1);
  console.log("!!!", num2);

  var num1 = 100;
  var num2 = 300;

  console.log("@@@", num1);
  console.log("@@@", num2);
}

window.onload = function () {
  //즉시 실행함수란? --> 함수를 생성하자마자 스스로를 실행시키는 함수.
  (function (number) {
    console.log("즉시실행함수 입니다.", number);
  })(100);

  var list = document.querySelector(".list");
  console.log(list); //값 출력
  console.dir(list); //값의 구조 출력

  console.log(list.dataset.count);
  var dataCount = parseInt(list.dataset.count);

  //.list에 dataCount의 수만큼 li태그를 생성한다.
  for (var i = 0; i < dataCount; i++) {
    (function (number) {
      // li태그를 생성하고 내부 텍스트는 i+1 한값으로 셋팅.
      var eachItem = document.createElement("li");
      eachItem.innerText = number;

      //무엇을 클릭해도 11이 나오는 원인.

      // 1.event parameter 받아와서 출력하기.
      // 2. 즉시실행함수를 이용해서 출력하기.

      eachItem.addEventListener("click", function () {
        alert(number);
      });

      //생성된 li태그를 .list에 추가한다.
      list.appendChild(eachItem);
    })(i + 1);
  }
  //callback
  // 주로 비동기 또는 이벤트 핸들링에서 사용하는 함수 표현식.
  // 비동기의 특징 :
  //1.어떤함수가 시작하는 시간 또는 지점 어떤 함수가 종료되는 시간 또는 지점이 명확하지 않은 코드의 형태
  //2.코드 흐름에서 분리된 형태(모든 코드는 위에서 아애로 실행. 하나의 명령이 종료되어야 다음명령 실행)
  //   -->하나의 명령이 종료되지 않은 상태에서 다음 코드가 실행된다.
  // var printMessage = function printMessage(messeage) {
  //   console.log(message);
  // };
  // console.log(printMessage, typeof printMessage);

  // //변수에 할당된 함수를 호출.

  // printMessage("asdasdasd");

  function printSumResult(from, to, endfunction) {
    //setTimeout(함수, 지연시간);
    setTimeout(function () {
      var sum = 0;
      for (var i = from; i <= to; i++) {
        sum += i;
      }
      console.log(sum);
      endfunction(sum);
    }, 3000);
  }
  printSumResult(1, 1_000_000_000, function (sum) {
    alert("결과는 " + sum + " 입니다.");
  });

  printSumResult(1000, 1_000_000_000, function (sum) {
    if (confirm("결과가 나왔습니다. 결과를 보실래요?")) {
      alert(sum);
    }
  });

  printCalcResult(10, 20, "+");
  printCalcResult(10, 20, "-");
  printCalcResult(10, 20, "/");
  printCalcResult(10, 20, "*");

  // getaddResult(100, 200);

  function printCalcResult(number1, number2, operator) {
    if (operator === "+") {
      var result = getaddResult(number1, number2);
      console.log(result);
    } else if (operator === "-") {
      var result = getSubtractResult(number1, number2);
      console.log(result);
    } else if (operator === "/") {
      var result = getDivideResult(number1, number2);
      console.log(result);
    } else if (operator === "*") {
      var result = getMultiplicateResult(number1, number2);
      console.log(result);
    }

    function getaddResult(number1, number2) {
      return number1 + number2;
    }
    function getSubtractResult(number1, number2) {
      return number1 - number2;
    }
    function getDivideResult(number1, number2) {
      return number1 / number2;
    }
    function getMultiplicateResult(number1, number2) {
      return number1 * number2;
    }
  }

  function calc(num1, num2) {
    console.log(arguments);
    return num1 + num2;
  }

  function addAll() {
    var sum = 0;

    for (var i = 0; i < arguments.length; i++) {
      sum += arguments[i];
    }

    return sum;
  }

  var addAllResult = addAll(10, 20, 30, 40, 50, 60, 70);
  console.log(addAllResult);

  var result = calc(10, 30);
  console.log(result);

  var result = calc(10, 30, 100);
  console.log(result);

  var result = calc(10, 30, 100, 1000);
  console.log(result);

  var result = calc(10);
  console.log(result);

  var result = calc();
  console.log(result);
};
