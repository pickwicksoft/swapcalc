function onRamSelectChange() {
	var select = document.getElementById('ram-select');
	var customWrapper = document.getElementById('custom-ram-wrapper');
	if (select.value === 'custom') {
		customWrapper.classList.remove('d-none');
	} else {
		customWrapper.classList.add('d-none');
	}
	calcSwap();
}
function calcSwap() {
	var select = document.getElementById('ram-select');
	var ram;
	if (select.value === 'custom') {
		ram = parseFloat(document.getElementById('ram-input').value);
	} else {
		ram = parseFloat(select.value);
	}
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