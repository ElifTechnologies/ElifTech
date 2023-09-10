(function ($) {
    "use strict";
    var ELIF = {};
  
  /*************************
    Predefined Variables
  *************************/
    var $window = $(window),
      $document = $(document),
      $body = $('body'),
      $countdownTimer = $('.countdown'),
      $counter = $('.counter');
    //Check if function exists
    $.fn.exists = function () {
      return this.length > 0;
    };
  
  
  /*************************
           addOrder0Class
  *************************/
  ELIF.addOrder0Class = function () {
    $( ".feature-card" ).each(function() {
        var imgcolumn = $(this).find('img').parents('.column');
        $(imgcolumn).addClass('abc');		
      });
  };
  
  
  /****************************************************
       ELIF Window load and functions
  ****************************************************/
  
    //Window load functions
    $window.on("load", function () {
  
    });
  
    //Document ready functions
    $document.ready(function () {
      ELIF.addOrder0Class()
      
    });
  
  })(jQuery);