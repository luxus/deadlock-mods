// HUD registrar. hud_join_team.xml is part of the always-loaded HUD, so the
// ADDONS block exists in the main menu. No commend targets here.
const syncHudMute = mute => {
	try {
		let a = $.GetContextPanel(), root = a;
		while (a && a.IsValid && a.IsValid()) { root = a; a = a.GetParent(); }
		if (!root || !root.IsValid || !root.IsValid()) return;
		if (root.SetHasClass && root.BHasClass && root.BHasClass('DcMuteSound') !== mute) root.SetHasClass('DcMuteSound', mute);
		const n = root.FindChildTraverse ? root.FindChildTraverse('CommendNotification') : null;
		if (n && n.IsValid && n.IsValid()) {
			if (n.SetHasClass && n.BHasClass && n.BHasClass('DcMuteSound') !== mute) n.SetHasClass('DcMuteSound', mute);
			const want = mute ? '' : 'UI.CommendToast';
			if (n.GetAttributeString && n.SetAttributeString && n.GetAttributeString('toast_appear_sound', 'UI.CommendToast') !== want) {
				n.SetAttributeString('toast_appear_sound', want);
			}
		}
	} catch (e) { /* no hud notification */ }
};
const publish = v => {
	const bag = dcBag();
	bag.on = !!(v && v.on);
	bag.mute = !!(v && v.mute);
	syncHudMute(bag.mute);
};
try {
	AddonSettings.register(COMMEND_SCHEMA({ on: true, mute: false }), publish);
	$.Msg('DC-diag register hud');
} catch (e) {
	try { $.Msg('Commend: hud register error ' + e); } catch (e2) { /* no console */ }
}
