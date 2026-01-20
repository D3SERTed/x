__d("sdk.cp.Constants", ["MPNLocalState", "UrlMap", "sdk.Runtime"], function(e, t, n, r, o, a, i) {
    "use strict";
    e = n("sdk.Runtime").getIsVersioned() ? r("UrlMap").resolve("www") + "/" + n("sdk.Runtime").getVersion() + "/plugins/customer_chat/bubble" : r("UrlMap").resolve("www") + "/plugins/customer_chat/bubble", t = n("sdk.Runtime").getIsVersioned() ? r("UrlMap").resolve("social_plugin") + "/" + n("sdk.Runtime").getVersion() + "/customer_chat/bubble" : r("UrlMap").resolve("social_plugin") + "/customer_chat/bubble", o = {
        attribute: {
            alignment: "alignment",
            mobilePath: "mobile_path",
            desktopBottomSpacing: "desktop_bottom_spacing"
        },
        path: {
            landingPage: "/",
            welcomePage: "/welcome",
            bubble: "/bubble",
            itp: "/itpcontinue"
        },
        localStateKey: r("MPNLocalState").LOCAL_STATE_KEY,
        animationEvents: ["animationend", "mozAnimationEnd", "MSAnimationEnd", "oAnimationEnd", "webkitAnimationEnd"],
        blankFrameURL: e,
        blankFrameNewDomainURL: t
    }, i.default = o
}, 98)