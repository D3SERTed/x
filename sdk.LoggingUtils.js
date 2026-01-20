__d("sdk.LoggingUtils", ["sdk.Impressions", "sdk.feature"], function(o, l, n, r, s, a, i) {
    "use strict";
    var e = {
        buttonLoad: "client_login_button_load",
        buttonClick: "client_login_click",
        loginSuccess: "client_login_success",
        loginCancel: "client_login_cancel",
        popupHide: "client_login_popup_hide_xfoa",
        popupShow: "client_login_popup_show_xfoa",
        loginEnd: "client_login_end",
        loginStart: "client_login_start",
        loginCompleteHeartbeat: "client_login_complete_heartbeat",
        loginStatusPopupShowXfoa: "client_login_status_popup_show_xfoa",
        loginStatusPopupHideXfoa: "client_login_status_popup_hide_xfoa",
        loginStatusPopupClickXfoa: "client_login_status_popup_click_xfoa",
        loginStatusPopupErrorXfoa: "client_login_status_popup_error_xfoa"
    };

    function t(e, t, o) {
        r("sdk.Impressions").log(117, {
            payload: d.extends({}, o || {}, {
                logger_id: e,
                action: t,
                client_funnel_version: n("sdk.feature")("oauth_funnel_logger_version", 1)
            })
        })
    }

    function o(e, n) {
        var r = e && e.cbt !== void 0 ? Number(e.cbt) : 0;
        t(e == null ? void 0 : e.logger_id, n, {
            cbt_delta: Date.now() - r
        })
    }

    function l(e, n) {
        n !== void 0 && t(e, n)
    }

    function s(n, r) {
        n !== void 0 && t(r, e.loginStatusPopupErrorXfoa, {
            message: n
        })
    }
    i.logEventName = e, i.logEvent = t, i.logLoginEvent = o, i.logPopupEvent = l, i.logDisambiguationTrayEvent = s
}, 98)