// Client-side search for /news/all/ and /news/archive/.
// Filters elements marked .news-item by their data-search attribute, or by
// their visible text if they have none. All words must match.
(function () {
	var input = document.getElementById("news-search");
	if (!input) return;
	var status = document.getElementById("news-search-status");

	// Ignore case and accents, so "bingol" finds "Bingöl" and "istanbul" finds "İstanbul".
	function fold(s) {
		return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
			.replace(/ı/g, "i").replace(/\s+/g, " ");
	}

	var items = Array.prototype.map.call(document.querySelectorAll(".news-item"), function (el) {
		return { el: el, text: fold(el.getAttribute("data-search") || el.textContent) };
	});

	function run() {
		var words = fold(input.value).trim().split(" ").filter(Boolean);
		var shown = 0;
		items.forEach(function (item) {
			var hit = words.every(function (w) { return item.text.indexOf(w) !== -1; });
			item.el.hidden = !hit;
			if (hit) shown++;
		});
		status.textContent = !words.length ? "" :
			shown === 0 ? "No posts found." :
			shown + (shown === 1 ? " post" : " posts") + " found";
	}

	input.addEventListener("input", run);

	// Allow links such as /news/all/?q=recomb
	var q = new URLSearchParams(window.location.search).get("q");
	if (q) input.value = q;
	run();
})();
