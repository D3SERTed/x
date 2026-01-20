__d("sdk.Runtime", ["JSSDKRuntimeConfig", "sdk.Model"], function(e, t, n, r, o, a, i) {
    var l = {
            UNKNOWN: 0,
            PAGETAB: 1,
            CANVAS: 2,
            PLATFORM: 4
        },
        s = new(n("sdk.Model"))({
            AccessToken: "",
            AutoLogAppEvents: !1,
            ClientID: "",
            CookieUserID: "",
            EnforceHttps: !1,
            Environment: l.UNKNOWN,
            FamilyLoginLoaded: !1,
            GraphDomain: "",
            Initialized: !1,
            IsSPIN: !!r("JSSDKRuntimeConfig").isSPIN,
            IsVersioned: !1,
            KidDirectedSite: void 0,
            Locale: r("JSSDKRuntimeConfig").locale,
            LoggedIntoFacebook: void 0,
            LoginStatus: void 0,
            Revision: r("JSSDKRuntimeConfig").revision,
            Rtl: r("JSSDKRuntimeConfig").rtl,
            Scope: void 0,
            SDKAB: r("JSSDKRuntimeConfig").sdkab,
            SDKUrl: r("JSSDKRuntimeConfig").sdkurl,
            SDKNS: r("JSSDKRuntimeConfig").sdkns,
            ShouldLoadFamilyLogin: !1,
            UseCookie: !1,
            UseLocalStorage: !0,
            UserID: "",
            Version: void 0
        });
    c("Object", "assign", !1, s, {
        ENVIRONMENTS: l,
        isEnvironment: function(t) {
            var e = this.getEnvironment();
            return (t | e) === e
        },
        isCanvasEnvironment: function() {
            return this.isEnvironment(l.CANVAS) || this.isEnvironment(l.PAGETAB)
        }
    }), (function() {
        var e = /app_runner/.test(window.name) ? l.PAGETAB : /iframe_canvas/.test(window.name) ? l.CANVAS : l.UNKNOWN;
        (e | l.PAGETAB) === e && (e |= l.CANVAS), s.setEnvironment(e)
    })(), e = s, i.default = e
}, 98)