__d("PolarisReclaimAccountPageStrings", ["fbt", "PolarisExternalLink.react", "react", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = u.jsx(r("PolarisExternalLink.react"), {
            href: "https://help.instagram.com/370452623149242",
            children: s._( /*BTDS*/ "Learn more")
        });

    function d(e) {
        switch (e) {
            case "invalid":
                return s._( /*BTDS*/ "Broken link");
            case "expired":
                return r("vulture")("e744RKKuC8MXeL5akXoYRsIo2Qw="), s._( /*BTDS*/ "Link expired");
            case "rate_limited":
                return s._( /*BTDS*/ "Link no longer valid");
            case "already_activated":
                return s._( /*BTDS*/ "Your account has been reactivated");
            default:
                return s._( /*BTDS*/ "Want to keep using this account?")
        }
    }

    function m(e, t, n) {
        switch (n) {
            case "invalid":
                return s._( /*BTDS*/ "Sorry, this link is broken. To keep your account, log in with your username and password.");
            case "expired":
                return r("vulture")("gt8ODrUwE7Q84UTO_eOyNC1BzaU="), s._( /*BTDS*/ "This link doesn't work anymore because your account has been deleted. To keep using Instagram, create a new account.");
            case "rate_limited":
                return s._( /*BTDS*/ "Sorry, this link doesn't work anymore. To keep your account, log in with your username and password.");
            case "already_activated":
                return s._( /*BTDS*/ "Your account has already been reactivated. To start using Instagram again, log in with your username and password.");
            default:
                return s._( /*BTDS*/ "You requested to delete {username}. If you want to keep it, you have until {date} to let us know. Otherwise, all your posts and information will be deleted. {help center link}.", [s._param("username", e), s._param("date", t), s._param("help center link", c)])
        }
    }

    function p(e) {
        switch (e) {
            case "already_activated":
            case "invalid":
            case "rate_limited":
                return _;
            case "expired":
                return r("vulture")("Yf4RhdNJxBv_Gwb2TL87HS1rj0A="), s._( /*BTDS*/ "Create new account");
            default:
                return s._( /*BTDS*/ "Keep account")
        }
    }
    var _ = s._( /*BTDS*/ "Log in"),
        f = s._( /*BTDS*/ "Back to login");
    l.getReclaimPageTitle = d, l.getReclaimAccountText = m, l.getReclaimButtonText = p, l.LOGIN_BUTTON_TEXT = _, l.BACK_TO_LOGIN_BUTTON_TEXT = f
}), 226)