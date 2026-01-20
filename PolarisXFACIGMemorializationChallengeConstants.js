__d("PolarisXFACIGMemorializationChallengeConstants", ["fbt", "IGDSTextVariants.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = s._( /*BTDS*/ "Confirm your identity"),
        d = function(t) {
            return u.jsxs(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                textAlign: "center",
                children: [s._( /*BTDS*/ "This profile,"), " @" + (t != null ? t : "") + ", ", s._( /*BTDS*/ "is in a special memorialized state and cannot be accessed.")]
            })
        },
        m = s._( /*BTDS*/ "If you think this is a mistake, submit a video selfie to confirm your identity so you can log into the profile."),
        p = s._( /*BTDS*/ "Confirm with video selfie"),
        _ = s._( /*BTDS*/ "Not now");
    l.HEADER_TEXT = c, l.getDescriptionTextP1 = d, l.DESCRIPTION_TEXT_P2 = m, l.PRIMARY_BUTTON_TEXT = p, l.NOT_NOW_BUTTON_TEXT = _
}), 226)