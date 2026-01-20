__d("sdk.RPC", ["Assert", "JSONRPC", "Queue"], function(e, t, n, r, o, a, i) {
    var l = new(n("Queue")),
        s = new(n("JSONRPC"))(function(e) {
            l.enqueue(e)
        });
    e = {
        local: s.local,
        remote: s.remote,
        stub: c(s.stub, "bind", !0, s),
        setInQueue: function(t) {
            n("Assert").isInstanceOf(n("Queue"), t), t.start(function(e) {
                s.read(e)
            })
        },
        getOutQueue: function() {
            return l
        }
    }, t = e, i.default = t
}, 98)