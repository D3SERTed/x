__d("usePolarisNavigationIconHandler", ["$InternalEnum", "IGDSAddFilled24Icon.react", "IGDSAddOutline24Icon.react", "IGDSHomePanoFilled24dpIcon.react", "IGDSHomePanoFilledIcon.react", "IGDSHomePanoOutline24dpIcon.react", "IGDSHomePanoOutlineIcon.react", "IGDSNewPostPanoFilledIcon.react", "IGDSNewPostPanoOutlineIcon.react", "IGDSReelsPanoFilled24dpIcon.react", "IGDSReelsPanoFilledIcon.react", "IGDSReelsPanoOutline24dpIcon.react", "IGDSReelsPanoOutlineIcon.react", "IGDSSearchPanoFilledIcon.react", "IGDSSearchPanoOutlineIcon.react", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored(["CONTROL", "BORDERED"]);

    function s(t, n) {
        var o = n === void 0 ? !1 : n,
            a = u();
        switch (t) {
            case "Feed":
                switch (a) {
                    case e.BORDERED:
                        return r(o ? "IGDSHomePanoFilled24dpIcon.react" : "IGDSHomePanoOutline24dpIcon.react");
                    default:
                        return r(o ? "IGDSHomePanoFilledIcon.react" : "IGDSHomePanoOutlineIcon.react")
                }
            case "Search":
                return r(o ? "IGDSSearchPanoFilledIcon.react" : "IGDSSearchPanoOutlineIcon.react");
            case "Create":
                switch (a) {
                    case e.BORDERED:
                        return r(o ? "IGDSAddFilled24Icon.react" : "IGDSAddOutline24Icon.react");
                    default:
                        return r(o ? "IGDSNewPostPanoFilledIcon.react" : "IGDSNewPostPanoOutlineIcon.react")
                }
            case "Reels":
                switch (a) {
                    case e.BORDERED:
                        return r(o ? "IGDSReelsPanoFilled24dpIcon.react" : "IGDSReelsPanoOutline24dpIcon.react");
                    default:
                        return r(o === !0 ? "IGDSReelsPanoFilledIcon.react" : "IGDSReelsPanoOutlineIcon.react")
                }
        }
    }
    var u = function() {
        return r("qex")._("3940") === !0 ? e.BORDERED : e.CONTROL
    };
    l.PrismVariant = e, l.usePolarisNavigationIconHandler = s, l.getPrismVariant = u
}), 98)