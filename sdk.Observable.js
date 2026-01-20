__d("sdk.Observable", [], function(e, t, n, r, o, a) {
    e = function() {
        var e = this;
        this.getSubscribers = function(t) {
            return e.$1[t] || (e.$1[t] = [])
        }, this.clearSubscribers = function(t) {
            t && (e.$1[t] = [])
        }, this.subscribe = function(t, n) {
            t = e.getSubscribers(t), t.push(n)
        }, this.unsubscribe = function(t, n) {
            t = e.getSubscribers(t);
            for (var r = 0; r < t.length; r++)
                if (t[r] === n) {
                    t.splice(r, 1);
                    break
                }
        }, this.inform = function(t, n) {
            t = e.getSubscribers(t);
            for (var r = function() {
                    if (t[o] === null) return 1;
                    try {
                        t[o].call(e, n)
                    } catch (e) {
                        window.setTimeout(function() {
                            throw e
                        }, 0)
                    }
                }, o = 0; o < t.length; o++) r()
        }, this.$1 = {}
    }, a.Observable = e
}, 66)