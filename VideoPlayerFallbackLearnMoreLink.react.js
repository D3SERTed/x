__d("VideoPlayerFallbackLearnMoreLink.react", ["fbt", "CometFacebookHelpURLConstants", "FDSLink.react", "FDSText.react", "gkx", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e = r("gkx")("20836") ? "/help/work/1876956335887765/i-cant-view-or-play-videos-on-workplace" : o("CometFacebookHelpURLConstants").FACEBOOK_HELP_BASE_URL + "/396404120401278/list";
        return u.jsx(r("FDSText.react"), {
            color: "primaryOnMedia",
            type: "headlineEmphasized3",
            children: u.jsx(r("FDSLink.react"), {
                "aria-label": s._( /*BTDS*/ "Learn more about video playback issues"),
                href: e,
                target: "_blank",
                children: s._( /*BTDS*/ "Learn more")
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)