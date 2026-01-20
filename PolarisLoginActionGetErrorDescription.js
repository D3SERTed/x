__d("PolarisLoginActionGetErrorDescription", ["PolarisAuthStrings", "PolarisInstajax"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e instanceof o("PolarisInstajax").AjaxError && e.statusCode === 403) {
            var t;
            if ((t = e.responseObject) != null && t.message) {
                var n = e.responseObject.message;
                return n
            } else return o("PolarisAuthStrings").ERROR_LOGIN_UNKNOWN
        } else return o("PolarisAuthStrings").ERROR_COULDNT_CONNECT
    }
    l.getErrorDescription = e
}), 98)