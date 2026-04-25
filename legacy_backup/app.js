(function(){
	// Lightweight script to auto-open registration forms based on URL hash
	// Works independently of other JS files by manipulating the DOM directly.

	function openRegisterForm(type = 'student') {
		// Ensure login section is visible and main app hidden
		const loginSection = document.getElementById('loginSection');
		const mainApp = document.getElementById('mainApp');
		if (loginSection) loginSection.style.display = 'flex';
		if (mainApp) mainApp.style.display = 'none';

		// Hide all login forms
		document.querySelectorAll('.login-form').forEach(f => f.classList.add('hidden'));

		if (type === 'student') {
			const form = document.getElementById('studentRegisterForm');
			if (form) {
				form.classList.remove('hidden');
				const first = form.querySelector('input, select, textarea');
				if (first) first.focus();
			}
		} else if (type === 'lecturer') {
			const form = document.getElementById('lecturerRegisterForm');
			if (form) {
				form.classList.remove('hidden');
				const first = form.querySelector('input, select, textarea');
				if (first) first.focus();
			}
		}
	}

	function parseHashForRegister(hash) {
		if (!hash) return null;
		const h = hash.replace('#', '').toLowerCase();
		if (h.includes('register')) {
			return h.includes('lecturer') ? 'lecturer' : 'student';
		}
		return null;
	}

	function handleHash() {
		const type = parseHashForRegister(location.hash);
		if (type) {
			// small timeout to let other scripts & layout settle
			setTimeout(() => openRegisterForm(type), 40);
		}
	}

	document.addEventListener('DOMContentLoaded', () => {
		handleHash();
		window.addEventListener('hashchange', handleHash);
	});

})();

