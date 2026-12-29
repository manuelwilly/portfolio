$(document).ready(function(){
	// toggle the nav
	$('.menu-icon').click( function() { 
		var $menu = $('.menu');
		var isOpen = $menu.toggleClass('not-hidden').hasClass('not-hidden');
		$(this).attr('aria-expanded', isOpen ? 'true' : 'false');
	});

	// close mobile nav on link click
	$('.menu a').click( function() {
		if ($('.menu').hasClass('not-hidden')) {
			$('.menu').removeClass('not-hidden');
			$('.menu-icon').attr('aria-expanded', 'false');
		}
	});

	// close mobile nav on Escape
	$(document).keydown( function(e) {
		if (e.key === 'Escape' || e.keyCode === 27) {
			if ($('.menu').hasClass('not-hidden')) {
				$('.menu').removeClass('not-hidden');
				$('.menu-icon').attr('aria-expanded', 'false').focus();
			}
		}
	});
});
