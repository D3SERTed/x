__d("sdk.XFBML.Video", ["Assert", "IframePlugin", "ObservableMixin", "sdk.Event", "sdk.XD"], function(e, t, n, r, o, a, i) {
    var l = (function() {
            function e(e) {
                this.$1 = e.isMuted, this.$2 = e.volume, this.$3 = e.timePosition, this.$4 = e.duration
            }
            var t = e.prototype;
            return t.update = function(e) {
                e.isMuted !== void 0 && (this.$1 = e.isMuted), e.volume !== void 0 && (this.$2 = e.volume), e.timePosition !== void 0 && (this.$3 = e.timePosition), e.duration !== void 0 && (this.$4 = e.duration)
            }, t.isMuted = function() {
                return this.$1
            }, t.getVolume = function() {
                return this.$1 ? 0 : this.$2
            }, t.getCurrentPosition = function() {
                return this.$3
            }, t.getDuration = function() {
                return this.$4
            }, e
        })(),
        s = (function() {
            function e(e, t, n) {
                this.$1 = e, this.$2 = t, this.$3 = n
            }
            var t = e.prototype;
            return t.play = function() {
                r("sdk.XD").sendToFacebook(this.$1, {
                    method: "play",
                    params: c("JSON", "stringify", !1, {})
                })
            }, t.pause = function() {
                r("sdk.XD").sendToFacebook(this.$1, {
                    method: "pause",
                    params: c("JSON", "stringify", !1, {})
                })
            }, t.seek = function(e) {
                n("Assert").isNumber(e, "Invalid argument"), r("sdk.XD").sendToFacebook(this.$1, {
                    method: "seek",
                    params: c("JSON", "stringify", !1, {
                        target: e
                    })
                })
            }, t.mute = function() {
                r("sdk.XD").sendToFacebook(this.$1, {
                    method: "mute",
                    params: c("JSON", "stringify", !1, {})
                })
            }, t.unmute = function() {
                r("sdk.XD").sendToFacebook(this.$1, {
                    method: "unmute",
                    params: c("JSON", "stringify", !1, {})
                })
            }, t.setVolume = function(e) {
                n("Assert").isNumber(e, "Invalid argument"), r("sdk.XD").sendToFacebook(this.$1, {
                    method: "setVolume",
                    params: c("JSON", "stringify", !1, {
                        volume: e
                    })
                })
            }, t.isMuted = function() {
                return this.$3.isMuted()
            }, t.getVolume = function() {
                return this.$3.getVolume()
            }, t.getCurrentPosition = function() {
                return this.$3.getCurrentPosition()
            }, t.getDuration = function() {
                return this.$3.getDuration()
            }, t.subscribe = function(e, t) {
                var r = this;
                return n("Assert").isString(e, "Invalid argument"), n("Assert").isFunction(t, "Invalid argument"), this.$2.subscribe(e, t), {
                    release: function() {
                        r.$2.unsubscribe(e, t)
                    }
                }
            }, e
        })();
    e = n("IframePlugin").extend({
        constructor: function(t, o, a, i) {
            this.parent(t, o, a, i), this._videoController = null, this._sharedObservable = null, this._sharedVideoCache = null, this.subscribe("xd.onVideoAPIReady", function(e) {
                this._sharedObservable = new(n("ObservableMixin")), this._sharedVideoCache = new l(c("JSON", "parse", !1, e.data)), this._videoController = new s(this._iframeOptions.name, this._sharedObservable, this._sharedVideoCache), r("sdk.Event").fire("xfbml.ready", {
                    type: "video",
                    id: i.id,
                    instance: this._videoController
                })
            }), this.subscribe("xd.stateChange", function(e) {
                this._sharedObservable.inform(e.state)
            }), this.subscribe("xd.cachedStateUpdateRequest", function(e) {
                this._sharedVideoCache.update(c("JSON", "parse", !1, e.data))
            })
        },
        getParams: function() {
            return {
                allowfullscreen: "bool",
                autoplay: "bool",
                controls: "bool",
                href: "url",
                show_captions: "bool",
                show_text: "bool"
            }
        },
        getConfig: function() {
            return {
                fluid: !0,
                full_width: !0
            }
        }
    }), t = e, i.default = t
}, 98)