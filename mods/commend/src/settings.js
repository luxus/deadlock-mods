// Settings glue. The master switch is published on the shared bag and applied
// to this layout's buttons. SPEC-OPEN O-C6: no ClientUI_FireOutput mute poll.
const publish = v => {
	const bag = dcBag();
	bag.on = !!(v && v.on);
	bag.mute = !!(v && v.mute);
	try { if (typeof $.DcApply === 'function') $.DcApply(); } catch (e) { /* layout has no rows */ }
};
try {
	AddonSettings.register(COMMEND_SCHEMA({ on: true, mute: false }), publish);
	$.Msg('Commend: ' + VERSION + ' loaded (' + AddonSettings.language() + ')');
} catch (e) {
	try { $.Msg('Commend: settings ' + e); } catch (e2) { /* no console */ }
}
