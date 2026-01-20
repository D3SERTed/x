__d("igMapTypenameToRelayID", ["FBLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, o) {
        switch (e) {
            case "XDTActivityFeedStory":
                return (o == null ? void 0 : o.args) != null && typeof o.args == "object" && typeof o.args.tuuid == "string" ? o.args.tuuid : null;
            case "XDTFollowUpOption":
                return null;
            case "XDTMediaDict": {
                if (t == null) return r("FBLogger")("ig_web").warn("XDTMediaDict id is null"), null;
                var a = t.split("_"),
                    i = a.length > 2;
                return i ? e + ":" + t : e + ":" + a[0]
            }
            case "XDTCommentDict":
                return n == null ? null : e + ":" + n;
            case "XDTPollSticker":
                return o != null && s(o.poll_id) ? String(o.poll_id) : null;
            case "XDTReelDict":
                return t == null ? null : e + ":" + t;
            case "XDTThread":
                return null;
            case "XDTBloksStickerDataDict":
                return null;
            case "XDTAdMediaItem":
                return typeof(o == null ? void 0 : o.ad_id) == "string" ? e + ":" + o.ad_id : null;
            case "XDTTextLink":
                return null;
            default:
                return n != null ? e + ":" + n : t != null ? e + ":" + t : null
        }
    }

    function s(e) {
        return typeof e == "string" || typeof e == "number"
    }
    l.default = e
}), 98)