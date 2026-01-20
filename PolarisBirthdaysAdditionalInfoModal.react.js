__d("PolarisBirthdaysAdditionalInfoModal.react", ["ix", "IGCoreImage.react", "IGCoreModal.react", "IGDSBox.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAgeCollectionHelpers", "PolarisBirthdayConstants", "PolarisBirthdayHelpers", "PolarisExternalLink.react", "PolarisIGCoreButton.react", "PolarisIGCoreModalHeader.react", "PolarisNavigationUtils", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.entrypoint,
            a = e.helpLink,
            i = e.onClose,
            l = a == null ? o("PolarisAgeCollectionHelpers").DATA_POLICY_LINK : a;
        n != null && o("PolarisBirthdayHelpers").logBirthdayAction(o("PolarisBirthdayConstants").StepTypes.LEARN_MORE, n);
        var c;
        t[0] !== i ? (c = u.jsx(r("PolarisIGCoreModalHeader.react"), {
            onClose: i,
            children: o("PolarisAgeCollectionHelpers").BIRTHDAYS_HEADER
        }), t[0] = i, t[1] = c) : c = t[1];
        var d;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx(r("IGDSBox.react"), {
            padding: 1,
            position: "relative",
            children: u.jsx(r("IGCoreImage.react"), {
                alt: o("PolarisAgeCollectionHelpers").BIRTHDAY_ICON_ALT_TEXT,
                src: {
                    dark: s("877412"),
                    light: s("877413")
                }
            })
        }), t[2] = d) : d = t[2];
        var m;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (m = u.jsx(r("IGDSBox.react"), {
            marginTop: 1,
            padding: 2,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                children: o("PolarisAgeCollectionHelpers").BIRTHDAYS_ON_IG_TITLE
            })
        }), t[3] = m) : m = t[3];
        var p;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = u.jsx(r("IGDSBox.react"), {
            padding: 3,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                textAlign: "center",
                children: o("PolarisAgeCollectionHelpers").BIRTHDAYS_ON_IG_BODY
            })
        }), t[4] = p) : p = t[4];
        var _;
        t[5] !== l ? (_ = o("PolarisUA").isMobile() && u.jsx(r("IGDSBox.react"), {
            padding: 2,
            position: "relative",
            children: u.jsxs(r("PolarisExternalLink.react"), {
                href: l,
                onClick: function() {
                    return o("PolarisNavigationUtils").openExternalURL(l)
                },
                children: [o("PolarisAgeCollectionHelpers").LEARN_MORE, " "]
            })
        }), t[5] = l, t[6] = _) : _ = t[6];
        var f;
        t[7] !== _ ? (f = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            marginBottom: 5,
            marginEnd: 7,
            marginStart: 7,
            marginTop: 5,
            position: "relative",
            children: [d, m, p, _]
        }), t[7] = _, t[8] = f) : f = t[8];
        var g;
        t[9] !== l ? (g = !o("PolarisUA").isMobile() && u.jsx("div", {
            className: "x6s0dn4 x1yvgwvq x13fuv20 x178xt8z x9f619 x1ypdohk x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu x11x8uw5 xl56j7k xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf",
            children: u.jsx(r("IGDSBox.react"), {
                position: "relative",
                width: "100%",
                children: u.jsx(r("PolarisIGCoreButton.react"), {
                    borderless: !0,
                    onClick: function() {
                        return o("PolarisNavigationUtils").openExternalURL(l)
                    },
                    children: u.jsx(r("IGDSText.react"), {
                        color: "primaryButton",
                        size: "body",
                        textAlign: "center",
                        weight: "semibold",
                        children: o("PolarisAgeCollectionHelpers").LEARN_MORE
                    })
                })
            })
        }), t[9] = l, t[10] = g) : g = t[10];
        var h;
        return t[11] !== c || t[12] !== f || t[13] !== g ? (h = u.jsxs(r("IGCoreModal.react"), {
            "aria-label": o("PolarisAgeCollectionHelpers").BIRTHDAYS_HEADER,
            size: o("PolarisUA").isMobile() ? "large" : "default",
            children: [c, f, g]
        }), t[11] = c, t[12] = f, t[13] = g, t[14] = h) : h = t[14], h
    }
    l.default = c
}), 98)