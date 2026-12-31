// Photo viewer for /media/. Opens any <a class="zoom"><img></a> in the
// <dialog id="lightbox">. Previous/next stay within the same tab.
(function () {
	var box = document.getElementById("lightbox");
	if (!box || !box.showModal) return; // very old browser: links open the image itself
	var img = box.querySelector("img");
	var caption = box.querySelector(".lightbox-caption");
	var original = box.querySelector(".lightbox-original");
	var links = [], at = 0;

	function show(i) {
		at = (i + links.length) % links.length;
		var link = links[at], thumb = link.querySelector("img");
		var isImage = /\.(jpe?g|png|webp|gif)([?#].*)?$/i.test(link.href);

		// Show the picture we already have, then swap in the larger one if there is one.
		img.src = thumb.src;
		img.alt = thumb.alt;
		if (isImage && link.href !== thumb.src) {
			var big = new Image();
			big.onload = function () { if (links[at] === link) img.src = big.src; };
			big.src = link.href;
		}
		function fit() {
			if (links[at] !== link || !thumb.naturalHeight) return;
			// As large as fits in 88% of the width and 80% of the height.
			img.style.width = "min(88vw, " + (80 * thumb.naturalWidth / thumb.naturalHeight) + "vh)";
		}
		fit();
		if (!thumb.naturalHeight) {
			thumb.loading = "eager";
			thumb.addEventListener("load", fit, { once: true });
		}

		caption.textContent = link.getAttribute("data-caption") || "";
		original.hidden = !link.hasAttribute("data-full");
		original.href = link.href;
	}

	document.addEventListener("click", function (e) {
		var link = e.target.closest("a.zoom");
		if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
		e.preventDefault();
		links = Array.prototype.slice.call(link.closest(".tab-pane").querySelectorAll("a.zoom"));
		show(links.indexOf(link));
		box.showModal();
		document.documentElement.style.overflow = "hidden";
	});

	box.querySelector(".lightbox-prev").addEventListener("click", function () { show(at - 1); });
	box.querySelector(".lightbox-next").addEventListener("click", function () { show(at + 1); });
	box.querySelector(".lightbox-close").addEventListener("click", function () { box.close(); });
	box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
	box.addEventListener("keydown", function (e) {
		if (e.key === "ArrowLeft") show(at - 1);
		if (e.key === "ArrowRight") show(at + 1);
	});
	box.addEventListener("close", function () {
		document.documentElement.style.overflow = "";
		links[at].focus();
	});
})();
