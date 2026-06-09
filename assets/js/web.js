$(function() {
  /*** Header fixed ***/
  $(window).on("scroll", function () {
    var scrollPixel = $(window).scrollTop();
    if (scrollPixel < 100) {
      $('header').removeClass('headerFix');
    } else {
      $('header').addClass('headerFix');
    };
  });

  // Function to add a class when the modal is opened
  $(".search").on('click', function () {
    $('.modal-backdrop').addClass('d-none');
  });
  $("#topSearch").on('hidden.bs.modal', function () {
    $('.modal-backdrop').removeClass('d-none');
    $('#topSearch input[type="text"]').val('');
  });

  headerResize();

});

/*** Mobile Header toggle ***/
function headerResize() {
  $('.navbar-toggler').off('click');
  $('.navbar-toggler').on('click', function () {
    $('body').toggleClass('navbar-show');
    if ($('body').hasClass('navbar-show')) {
      $('body').css('overflow', 'hidden');
    } else {
      $('body').css('overflow', 'auto');
    }
  });

  $('.close-menu').off('click');
  $('.close-menu').on('click', function () {
    $('body').removeClass('navbar-show');
    $('body').css('overflow', 'auto');
    $(".subnav-inner").removeClass("open-subnav");
  });

  $(".custom-overlay").on("click", function () {
    $('body').removeClass("navbar-show");
    $('body').css('overflow', 'auto');
    $(".subnav-inner").removeClass("open-subnav"); 
  });
  
  if ($('body').hasClass('navbar-show')) {
    $('body').css('overflow', 'hidden');
  } else {
    $('body').css('overflow', 'auto');
  }

  $(document).on("click", ".subnav-inner > .nav-link", function() {
    $(this).parent().addClass("open-subnav");
  });
  
  $(document).on("click", ".back-link", function() {
    $(this).closest(".subnav-inner").removeClass("open-subnav");
  });
  
}

$(window).on('resize',function () {
  headerResize();
});
$(window).on("load", function () {
  jQuery("img.svg").each(function () {
    var $img = jQuery(this);
    var imgID = $img.attr("id");
    var imgClass = $img.attr("class");
    var imgURL = $img.attr("src");
    jQuery.get(
      imgURL,
      function (data) {
        var $svg = jQuery(data).find("svg");
        if (typeof imgID !== "undefined") {
          $svg = $svg.attr("id", imgID);
        }
        if (typeof imgClass !== "undefined") {
          $svg = $svg.attr("class", imgClass + " replaced-svg");
        }
        $svg = $svg.removeAttr("xmlns:a");
        if (
          !$svg.attr("viewBox") &&
          $svg.attr("height") &&
          $svg.attr("width")
        ) {
          $svg.attr(
            "viewBox",
            "0 0 " + $svg.attr("height") + " " + $svg.attr("width")
          );
        }
        $img.replaceWith($svg);
      },
      "xml"
    );
  });
});