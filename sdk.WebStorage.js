__d("sdk.WebStorage", ["Log"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e() {
        try {
            return window.localStorage
        } catch (e) {
            r("Log").warn("Failed to get local storage")
        }
        return null
    }

    function t() {
        try {
            var e = window.localStorage;
            if (e) {
                var t = "__test__" + Date.now();
                e.setItem(t, ""), e.removeItem(t)
            }
            return e
        } catch (e) {
            r("Log").warn("Failed to get local storage")
        }
        return null
    }

    function n() {
        try {
            return window.sessionStorage
        } catch (e) {
            r("Log").warn("Failed to get session storage")
        }
        return null
    }

    function o() {
        try {
            var e = window.sessionStorage;
            if (e) {
                var t = "__test__" + Date.now();
                e.setItem(t, ""), e.removeItem(t)
            }
            return e
        } catch (e) {
            r("Log").warn("Failed to get session storage")
        }
        return null
    }
    i.getLocalStorage = e, i.getLocalStorageForRead = t, i.getSessionStorage = n, i.getSessionStorageForRead = o
}, 98)