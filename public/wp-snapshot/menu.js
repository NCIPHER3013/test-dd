(function mobileMenu() {
	document.addEventListener("click", (event) => {
		const button = event.target.closest(".wp-block-navigation__responsive-container-open");
		const old = document.getElementById("snapshot-menu");
		if (old) old.remove();
		if (!button || old) return;
		const panel = document.createElement("div");
		panel.id = "snapshot-menu";
		panel.style.cssText = "position:fixed;inset:0;z-index:100000;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;font-size:18px";
		const close = document.createElement("button");
		close.textContent = "✕";
		close.setAttribute("aria-label", "Close menu");
		close.style.cssText = "position:absolute;top:20px;right:20px;border:0;background:none;font-size:24px";
		panel.append(close, ...[...button.closest("nav").querySelectorAll("a")].map((a) => a.cloneNode(true)));
		document.body.append(panel);
	});
})();
