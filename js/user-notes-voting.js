/**
 * Dynamic functionality for voting on user submitted notes.
 *
 */

( function( $, wp ) {
	$( '.wp-block-wporg-code-reference-comments .comment-list' ).on( 'click', 'a.user-note-voting-up, a.user-note-voting-down', function( event ) {
		event.preventDefault();

		var $item = $( this ),
			comment = $item.closest( '.comment' );

		$.post(
			wporg_note_voting.ajaxurl,
			{
				action:   'note_vote',
				comment:  $item.attr( 'data-id' ),
				vote:     $item.attr( 'data-vote' ),
				_wpnonce: $item.parent().attr( 'data-nonce' )
			},
			function( data ) {
				if ( '0' !== data ) {
					var hadFocus = $item.is( document.activeElement ),
						$voting = $( $.parseHTML( data ) );

					$item.closest( '.user-note-voting' ).replaceWith( $voting );
					if ( hadFocus ) {
						$voting.find( 'a[data-vote="' + $item.attr( 'data-vote' ) + '"]' ).trigger( 'focus' );
					}
					wp.a11y.speak( $( '.user-note-voting-count', comment ).text() );
				}
			},
			'text'
		).fail( function( jqXHR ) {
			// Follow the link only when the server rejected the vote. A repeated vote cancels the first.
			if ( jqXHR.status >= 400 && jqXHR.status < 500 ) {
				window.location = $item.attr( 'href' );
			}
		} );

		return false;
	} );
} )( window.jQuery, window.wp );
