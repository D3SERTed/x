__d("ObservableMixin", [], function(e, t, n, r, o, a) {
    function e() {
        this.__observableEvents = {}
    }
    e.prototype = {
        inform: function(t) {
            for (var e = this, n = Array.prototype.slice.call(arguments, 1), r = Array.prototype.slice.call(this.getSubscribers(t)), o = function() {
                    if (r[a] === null) return 1;
                    try {
                        r[a].apply(e, n)
                    } catch (e) {
                        window.setTimeout(function() {
                            throw e
                        }, 0)
                    }
                }, a = 0; a < r.length; a++) o();
            return this
        },
        getSubscribers: function(t) {
            return this.__observableEvents[t] || (this.__observableEvents[t] = [])
        },
        clearSubscribers: function(t) {
            return t && (this.__observableEvents[t] = []), this
        },
        subscribe: function(t, n) {
            return t = this.getSubscribers(t), t.push(n), this
        },
        unsubscribe: function(t, n) {
            t = this.getSubscribers(t);
            for (var e = 0; e < t.length; e++)
                if (t[e] === n) {
                    t.splice(e, 1);
                    break
                } return this
        }
    }, o.exports = e
}, null)