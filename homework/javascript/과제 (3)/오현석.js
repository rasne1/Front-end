//https://api.github.com/users
$().ready(function () {
  $(".load-git-users").on("click", function () {
    var jsonProm = fetch("https://api.github.com/users");
    console.log(jsonProm);

    jsonProm
      .then(function (jsonResponse) {
        return jsonResponse.json();
      })
      .then(function (posts) {
        for (var i = 0; i < posts.length; i++) {
          var postsList = posts[i];
          var postsLink = posts[i].html_url;
          var postsName = posts[i].login;
          var li = $("<li>");
          var img = $("<img>");
          //속성값 변경 attr(이름, 값)
          img.attr("src", postsList.avatar_url).css({
            width: "10rem",
            height: "10rem",
            borderRadius: "50%",
          });
          var div = $("<div>")
            .text(postsName)
            .data("htmlUrl", postsLink) // data(이름, 값) 저장
            .on("click", function () {
              location.href = $(this).data("htmlUrl"); //페이지이동
            });
          $(".posts").append(li);
          $(li).append(img).append(div);
        }
      });
  });
});
