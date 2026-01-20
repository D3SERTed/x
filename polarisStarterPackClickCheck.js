__d("polarisStarterPackClickCheck", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t, n) {
        var r = e === "starter_pack_dialog_open" && n === "intent_action" || e === "open_starter_pack_directory" && n === "full_page",
            o = e === "signup_app_with_starter_pack_info" && t === "logged_out_dialog_v2_primary_cta",
            a = e === "signup_web_with_starter_pack_info" && t === "logged_out_dialog_v2_secondary_cta";
        return r || o || a
    }
    i.default = e
}), 66)