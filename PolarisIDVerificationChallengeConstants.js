__d("PolarisIDVerificationChallengeConstants", ["fbt"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "ig_ufac",
        u = "ig_scraping",
        c = s._( /*BTDS*/ "Confirm your info on the app"),
        d = s._( /*BTDS*/ "Confirm your info on the app to get back to your account");

    function m(t, n) {
        return t === e || n ? c : d
    }

    function p(t) {
        return t === e ? s._( /*BTDS*/ "Confirm your information using the Instagram app to try to get back to your account.") : t === u ? s._( /*BTDS*/ "We've detected repeated automated behavior from your account. Confirm your information using the Instagram app to try to log in.") : s._( /*BTDS*/ "We noticed unusual activity from your account. Confirm your identity from the Instagram app to get back to your account.")
    }
    var _ = s._( /*BTDS*/ "This is a lock icon.");
    l.pageTitleTextFBT = m, l.pageDescriptionTextFBT = p, l.PAGE_ICON_DESC = _
}), 226)