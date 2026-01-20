__d("polarisGetMappedOwnerTypeFromReelDict", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t, n;
        switch ((t = e.owner) == null ? void 0 : t.type) {
            case "user":
                n = "GraphUser";
                break;
            case "tag":
                n = "GraphHashTag";
                break;
            case "location":
                n = "GraphLocation";
                break;
            default:
                n = "GraphUser"
        }
        return n
    }
    i.default = e
}), 66)