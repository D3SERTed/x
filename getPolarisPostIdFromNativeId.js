__d("getPolarisPostIdFromNativeId", ["FBLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e == null) return "";
        var t = e.split("_")[0];
        return t == null && r("FBLogger")("ig_web").mustfix("Couldn't get post Id from media Id: ${id} from Relay"), t
    }
    l.default = e
}), 98)