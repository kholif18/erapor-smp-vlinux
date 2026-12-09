$(function() {
	"use strict";
	$(".mobile-toggle-menu").on("click", function() {
		$(".wrapper").addClass("toggled")
	}), $(".toggle-icon").click(function() {
		$(".wrapper").hasClass("toggled") ? ($(".wrapper").removeClass("toggled"), $(".sidebar-wrapper").unbind("hover")) : ($(".wrapper").addClass("toggled"), $(".sidebar-wrapper").hover(function() {
			$(".wrapper").addClass("sidebar-hovered")
		}, function() {
			$(".wrapper").removeClass("sidebar-hovered")
		}))
	}), $(document).ready(function() {
		$(window).on("scroll", function() {
			$(this).scrollTop() > 300 ? $(".back-to-top").fadeIn() : $(".back-to-top").fadeOut()
		}), $(".back-to-top").on("click", function() {
			return $("html, body").animate({
				scrollTop: 0
			}, 600), !1
		})
	}), $(function() {
		$("#menu").metisMenu()
	}), $(".chat-toggle-btn").on("click", function() {
		$(".chat-wrapper").toggleClass("chat-toggled")
	}), $(".chat-toggle-btn-mobile").on("click", function() {
		$(".chat-wrapper").removeClass("chat-toggled")
	}), $(".email-toggle-btn").on("click", function() {
		$(".email-wrapper").toggleClass("email-toggled")
	}), $(".email-toggle-btn-mobile").on("click", function() {
		$(".email-wrapper").removeClass("email-toggled")
	}), $(".compose-mail-btn").on("click", function() {
		$(".compose-mail-popup").show()
	}), $(".compose-mail-close").on("click", function() {
		$(".compose-mail-popup").hide()
	}), $(".switcher-btn").on("click", function() {
		$(".switcher-wrapper").toggleClass("switcher-toggled")
	}), $(".close-switcher").on("click", function() {
		$(".switcher-wrapper").removeClass("switcher-toggled")
	})
});

/* ---------------------------------------------------------------------------
 * Pengaman AJAX e-Rapor.
 *
 * Beberapa halaman menampilkan LoadingOverlay lalu memanggil endpoint
 * lanjutan (mis. buka_tujuan) tanpa handler error/complete. Bila panggilan
 * itu gagal, overlay tidak pernah ditutup sehingga halaman berputar terus
 * padahal data sudah tersimpan. Blok ini:
 *   1. mengarahkan URL absolut ke localhost:8534 agar memakai origin halaman;
 *   2. menutup overlay dan menampilkan pesan bila AJAX gagal;
 *   3. menutup overlay setelah 45 detik bila server tidak merespons.
 * ------------------------------------------------------------------------ */
(function () {
    "use strict";

    var lastNotify = 0;

    function hideOverlays() {
        if (!window.jQuery) {
            return;
        }
        // Overlay global: $.LoadingOverlay("show") menempel di <body>.
        if (typeof jQuery.LoadingOverlay === "function") {
            try {
                jQuery.LoadingOverlay("hide", true);
            } catch (e) {
                /* abaikan */
            }
        }
        // Overlay yang dipasang pada elemen tertentu.
        if (jQuery.fn && jQuery.fn.LoadingOverlay) {
            try {
                jQuery(".content, .wrapper, body").LoadingOverlay("hide", true);
            } catch (e) {
                /* abaikan */
            }
        }
        // Sisa DOM overlay yang tertinggal.
        jQuery(".loadingoverlay").remove();
    }

    function notifyError(message) {
        var now = new Date().getTime();
        if (now - lastNotify < 4000) {
            return;
        }
        lastNotify = now;

        if (typeof round_error_noti === "function") {
            round_error_noti(message);
        } else if (typeof swal === "function") {
            swal({ title: "Gagal", text: message, type: "error" });
        } else if (window.console && console.error) {
            console.error(message);
        }
    }

    // 1) Jangan biarkan URL localhost (mis. HTML lama yang masih ter-cache)
    //    dikirim ke komputer pengguna.
    jQuery.ajaxPrefilter(function (options) {
        if (!options.url) {
            return;
        }
        try {
            var url = new URL(options.url, window.location.href);
            var host = (url.hostname || "").toLowerCase();
            var isLocal = host === "localhost" || host === "127.0.0.1" ||
                          host === "::1" || host === "[::1]";
            if (isLocal && (!url.port || url.port === "8534")) {
                options.url = url.pathname + url.search + url.hash;
            }
        } catch (e) {
            /* biarkan URL apa adanya */
        }
    });

    // 2) Saat request gagal: tutup overlay dan beri tahu pengguna.
    jQuery(document).on("ajaxError", function (event, jqXHR, settings, thrownError) {
        hideOverlays();

        var statusText = jqXHR && jqXHR.statusText ? jqXHR.statusText : "";
        if (thrownError === "abort" || statusText === "abort") {
            return;
        }

        var path = "";
        try {
            var failedUrl = new URL(settings.url, window.location.href);
            path = (failedUrl.host && failedUrl.host !== window.location.host
                ? failedUrl.host : "") + failedUrl.pathname;
        } catch (e) {
            /* abaikan */
        }

        var status = jqXHR && jqXHR.status ? jqXHR.status : 0;
        var reason = thrownError || statusText || "koneksi terputus";

        if (window.console && console.warn) {
            console.warn("[e-Rapor] AJAX gagal:", settings.url, status, reason);
        }
        var message = "Gagal memuat data" +
            (path ? " (" + path + ")" : "") +
            (status ? " - HTTP " + status : "") +
            ". " + reason +
            ". Data yang sudah tersimpan tidak hilang. Silakan muat ulang halaman.";

        notifyError(message);
    });

    // 3) Watchdog: overlay tidak boleh berputar tanpa akhir.
    var watchdog = null;

    jQuery(document).on("ajaxStart", function () {
        if (watchdog) {
            clearTimeout(watchdog);
        }
        watchdog = setTimeout(function () {
            watchdog = null;
            hideOverlays();
            notifyError("Server belum merespons. Data yang sudah tersimpan tidak hilang. Silakan muat ulang halaman atau periksa koneksi.");
        }, 45000);
    });

    jQuery(document).on("ajaxStop", function () {
        if (watchdog) {
            clearTimeout(watchdog);
            watchdog = null;
        }
    });
})();