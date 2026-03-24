var runMode = "jquery";

$().ready(function () {
  if (runMode === "jquery") {
    // vanilla ==> input, select 의 value를 get 하려면 element.value;
    // vanilla ==> input, select 의 value를 set 하려면 element.value = 값;
    // jquery ==> input, select 의 value를 get 하려면 element.val();
    // jquery ==> input, select 의 value를 set 하려면 element.val(값);
    $("#email").val("ddd@dddd.com");

    $("#jobs").on("change", function () {
      console.log($(this).val());
      var value = $(this).val();
      var text = $(this).children("option:selected").text();
      console.log(value, text);
    });

    var radios = $(".page-125 input[type='radio'][name='age']");
    for (var i = 0; i < radios.length; i++) {
      var radioss = radios[i];

      $(radioss).on("change", function () {
        var value = $(this).val();
        var text = $("label[for='" + this.id + "']").text();
        console.log(value, text);
      });
    }

    $("#checked-all").on("change", function () {
      $("input[type='checkbox'][name='favorate-genre']").prop(
        "checked",
        $(this).prop("checked"),
      );
    });
    $("input[type='checkbox'][name='favorate-genre']").on(
      "change",
      function () {
        //체크박스의 개수 세기
        var checkbox = $("input[type='checkbox'][name='favorate-genre']");
        var checkboxCount = checkbox.length;

        //체크한 박스 개수 세기
        var checkedCount = checkbox.filter(":checked").length;
        $("#checked-all").prop("checked", checkboxCount === checkedCount);
      },
    );
  }
});

window.onload = function () {
  if (runMode === "vanilla") {
    //모든 form 태그 공통.
    var email = this.document.querySelector("#email").value;
    console.log(email);

    this.document.querySelector("#email").value = "vv@nate.com";

    var jobs = this.document.querySelector("#jobs").value;
    console.log(jobs);

    //select 태그에서 option의 value가 3인것을 선택해라.

    this.document.querySelector("#jobs").value = "3";

    //select 태그에서 option의 value가 999인것을 선택해라.
    // value 999 가 없기떄문에 아무것도 안나옴.
    this.document.querySelector("#jobs").value = "999";

    //사용자가 select 태그에서 option을 변경했을 때
    // 해당 값을 출력해라.
    this.document
      .querySelector("#jobs")
      .addEventListener("change", function () {
        console.log(this.value);
        console.log(
          this.querySelector("option[value='" + this.value + "']").innerText,
        );
      });

    //radio event(click) ==> radio를 클릭 할 때
    // this.document
    //   .querySelector("iput[type='radio'][name='age']")
    //   .addEventListener("click", function () {
    //     // 클릭한 radio의 선택 상태를 콘솔에 출력.
    //     console.log(this.value, this.checked);
    //   });

    var radios = this.document.querySelectorAll(
      "input[type='radio'][name='age']",
    );

    // for (var i = 0; i < radios.length; i++) {
    //   radios[i].addEventListener("click", function () {
    //      클릭한 radio의 선택 상태를 콘솔에 출력.
    //     console.log(this.value, this.checked);
    //   });
    // }

    //radio event(change) ==> radio가 선택 될 때

    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener("change", function () {
        // 선택 상태가 변경된 radio의 선택 상태를 콘솔에 출력.
        console.log(this.value, this.checked);
      });
    }
    var checkboxes = this.document.querySelectorAll(
      "input[type = 'checkbox'][name='favorate-genre']",
    );

    var checkedAll = this.document.querySelector("#checked-all");
    checkedAll.addEventListener("change", function () {
      for (var i = 0; i < checkboxes.length; i++) {
        checkboxes[i].checked = this.checked;
      }
    });

    for (var i in checkboxes) {
      if (!isNaN(i)) {
        //console.log(i, checkboxes[i]);
        checkboxes[i].addEventListener("change", function () {
          //checkbox의 선택 상태가 변경될 때 마다 체크된 체크박스의 개수를 조회하여 출력.
          //checkboxes 다시한번 반복.
          var checkedCount = 0;
          for (var index = 0; index < checkboxes.length; index++) {
            if (checkboxes[index].checked) {
              checkedCount++;
            }
          }
          console.log(checkedCount, "개의 체크박스가 선택됨");

          checkedAll.checked = checkboxes.length === checkedCount;

          // 체크가 된것만 출력을 한다(value)
          if (this.checked) {
            console.log(this.value, this.checked);
          }
        });
      }
    }
  }
};
