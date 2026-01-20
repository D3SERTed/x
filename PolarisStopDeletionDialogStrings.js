__d("PolarisStopDeletionDialogStrings", ["fbt", "PolarisExternalLink.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = u.jsx(r("PolarisExternalLink.react"), {
            href: "https://help.instagram.com/370452623149242",
            children: s._( /*BTDS*/ "Learn more")
        });

    function d(e, t) {
        return t ? s._( /*BTDS*/ "Reactivate {username}?", [s._param("username", e)]) : s._( /*BTDS*/ "Want to keep using this account?")
    }

    function m(e, t, n) {
        return n ? s._( /*BTDS*/ "{username} is scheduled for permanent deletion on {date}. If you'd like to continue using {username2}, you can cancel deletion and reactivate your profile.", [s._param("username", e), s._param("date", t), s._param("username2", e)]) : s._( /*BTDS*/ "You requested to delete {username}. If you want to keep it, you have until {date} to let us know. Otherwise, all your posts and information will be deleted. {Learn More}", [s._param("username", e), s._param("date", t), s._param("Learn More", c)])
    }

    function p(e) {
        return e ? s._( /*BTDS*/ "Reactivate profile") : s._( /*BTDS*/ "Keep account")
    }

    function _(e) {
        return e ? s._( /*BTDS*/ "Not now") : s._( /*BTDS*/ "Back to log in")
    }
    l.getDeletionTitleText = d, l.getDeletionBodyText = m, l.getDeletionKeepAccountText = p, l.getDeletionBackToLoginText = _
}), 226)