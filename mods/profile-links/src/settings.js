try {
	plApply({ on: true, statlocker: true, deadchaps: true });
	AddonSettings.register(PL_SCHEMA, plApply);
	$.Msg('Profile Links: ' + VERSION + ' loaded (' + AddonSettings.language() + ')');
} catch (e) {
	try { $.Msg('Profile Links: settings ' + e); } catch (e2) { /* no console */ }
}
