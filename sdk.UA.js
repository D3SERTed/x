__d("sdk.UA", [], function(e, t, n, r, o, a) {
    e = navigator.userAgent;
    var i = {
            iphone: /\b(iPhone|iP[ao]d)/.test(e),
            ipad: /\b(iP[ao]d)/.test(e),
            android: /Android/i.test(e),
            nativeApp: /FBAN\/\w+;/i.test(e) && !/FBAN\/mLite;/.test(e),
            nativeAndroidApp: /FB_IAB\/\w+;/i.test(e),
            nativeInstagramApp: /Instagram/i.test(e),
            nativeMessengeriOSApp: /MessengerForiOS/i.test(e),
            nativeMessengerAndroidApp: /Orca\-Android/i.test(e),
            ucBrowser: /UCBrowser/i.test(e)
        },
        l = /Mobile/i.test(e),
        s = {
            ie: NaN,
            firefox: NaN,
            chrome: NaN,
            webkit: NaN,
            osx: NaN,
            edge: NaN,
            operaMini: NaN,
            ucWeb: NaN
        };
    t = /(?:MSIE.(\d+\.\d+))|(?:(?:Firefox|GranParadiso|Iceweasel).(\d+\.\d+))|(?:AppleWebKit.(\d+(?:\.\d+)?))|(?:Trident\/\d+\.\d+.*rv:(\d+\.\d+))/.exec(e), t && (s.ie = t[1] ? parseFloat(t[1]) : t[4] ? parseFloat(t[4]) : NaN, s.firefox = t[2] || "", s.webkit = t[3] || "", t[3] && (n = /(?:Chrome\/(\d+\.\d+))/.exec(e), s.chrome = n ? n[1] : "", r = /(?:Edge\/(\d+\.\d+))/.exec(e), s.edge = r ? r[1] : "")), o = /(?:Mac OS X (\d+(?:[._]\d+)?))/.exec(e), o && (s.osx = o[1]), t = /(?:Opera Mini\/(\d+(?:\.\d+)?))/.exec(e), t && (s.operaMini = t[1]), n = /(?:UCWEB\/(\d+(?:\.\d+))?)/.exec(e), n && (s.ucWeb = n[1] || "2.0");

    function u(e) {
        return String(e).split(".").map(function(e) {
            return parseFloat(e)
        })
    }
    var c = {};
    Object.keys(s).map(function(e) {
        var t = function() {
            return parseFloat(s[e])
        };
        t.getVersionParts = function() {
            return u(s[e])
        }, c[e] = t
    }), Object.keys(i).map(function(e) {
        c[e] = function() {
            return i[e]
        }
    }), c.mobile = function() {
        return i.iphone || i.ipad || i.android || l
    }, c.mTouch = function() {
        return i.android || i.iphone || i.ipad
    }, c.facebookInAppBrowser = function() {
        return i.nativeApp || i.nativeAndroidApp
    }, c.inAppBrowser = function() {
        return i.nativeApp || i.nativeAndroidApp || i.nativeInstagramApp
    }, c.mBasic = function() {
        return !!(s.ucWeb || s.operaMini)
    }, c.instagram = function() {
        return i.nativeInstagramApp
    }, c.messenger = function() {
        return i.nativeMessengeriOSApp || i.nativeMessengerAndroidApp
    }, c.isSupportedIABVersion = function(e) {
        if (!c.facebookInAppBrowser()) return !1;
        var t = /(?:FBAV\/(\d+(\.\d+)+))/.exec(navigator.userAgent);
        return !!(t && (t = parseFloat(t[1]), t >= e))
    }, r = c, a.default = r
}, 66)