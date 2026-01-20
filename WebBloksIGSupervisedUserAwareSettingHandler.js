__d("WebBloksIGSupervisedUserAwareSettingHandler", ["WebBloksIGSupervisedUserAwareSettingEvents"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var o = new Map(Object.entries(n)),
            a = String(o.get("setting_type"));
        t === "permissions_requested" ? r("WebBloksIGSupervisedUserAwareSettingEvents").emit("didRequestPermission", {
            settingType: a
        }) : t === "permissions_required" ? r("WebBloksIGSupervisedUserAwareSettingEvents").emit("onPermissionRequired", {
            settingType: a
        }) : t === "permissions_not_required" ? r("WebBloksIGSupervisedUserAwareSettingEvents").emit("onPermissionNotRequired", {
            settingType: a
        }) : t === "permissions_flow_dismissed" ? r("WebBloksIGSupervisedUserAwareSettingEvents").emit("onPermissionFlowDismissed", {
            settingType: a
        }) : t === "permissions_pending" ? r("WebBloksIGSupervisedUserAwareSettingEvents").emit("onPermissionPending", {
            settingType: a
        }) : t === "permissions_unrequested" && r("WebBloksIGSupervisedUserAwareSettingEvents").emit("didUnrequestPermission", {
            settingType: a
        })
    }
    l.default = e
}), 98)