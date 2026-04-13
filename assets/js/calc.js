function calcSwap() {
	let ram = parseFloat(document.getElementById('ram-input').value);
	var checkBox = document.getElementById("hibernationChecker");
	var useHibernation = checkBox.checked;
	if (isNaN(ram) || ram <= 0) {
		document.getElementById('min-swap').innerHTML = '—';
		return;
	}
	var swapSize = Math.round(Math.sqrt(ram));
	if (useHibernation) {
		swapSize += ram;
	}
	setLabel(swapSize.toString());
}
function setLabel(swaplabelText) {
	document.getElementById('min-swap').innerHTML = swaplabelText.concat(' GB');
}
calcSwap()