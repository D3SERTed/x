__d("CAAWebLoginLoggingEventUtils", ["CAALoginClientLoggingEventStep", "FBLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["/", "/index.php/"],
        s = ["/login/", "/login.php/", "/login/index.php/", "/login/device-based/regular/login/", "/login/web/", "/accounts/login/"];

    function u() {
        var e = window.location.pathname;
        return e.endsWith("/") || (e += "/"), e
    }

    function c(e) {
        if (e == null) return "login_home_page_init";
        switch (e) {
            case "full_page":
                return "full_page_init";
            case "logged_out_dialog":
                return "logged_out_dialog_init";
            case "logged_out_header":
                return "logged_out_header_init";
            case "logged_out_banner":
                return "logged_out_banner_init";
            default:
                return "login_home_page_init"
        }
    }

    function d(e) {
        if (e == null) return "login_home_page_interaction";
        switch (e) {
            case "full_page":
                return "full_page_interaction";
            case "logged_out_dialog":
                return "logged_out_dialog_interaction";
            default:
                return "login_home_page_interaction"
        }
    }

    function m(e) {
        return e != null && e === "full_page" ? "full_page_interaction" : "aymh_home_page_interaction"
    }

    function p(t) {
        if (t == null) return "home_page";
        if (t !== "home_page") return t;
        var n = u();
        return e.includes(n) ? "home_page" : s.includes(n) ? "full_page" : (r("FBLogger")("caa_login_web_logging").warn("Unexpected path for login event step"), "home_page")
    }

    function _(e, t) {
        if (t) return "LOGGED_IN_ACCOUNT_SWITCHER";
        if (e == null) return "COMPANY_ACCOUNT_ACCESS";
        var n = r("CAALoginClientLoggingEventStep").cast(e);
        if (n == null) return "COMPANY_ACCOUNT_ACCESS";
        switch (n) {
            case "home_page":
                return "COMET_HEADERLESS_LOGIN";
            case "full_page":
                return "LOGIN";
            case "logged_out_dialog":
                return "COMET_LOGIN_HEADER";
            case "dbl_page":
            case "full_page_pw_input":
                return "DEVICE_BASED_LOGIN";
            default:
                return "COMPANY_ACCOUNT_ACCESS"
        }
    }
    l.getCurrentPath = u, l.getEventInitCategory = c, l.getEventInteractionCategory = d, l.getAYMHEventInteractionCategory = m, l.getFinalEventStep = p, l.getLoginSource = _
}), 98)