__d("StreamBlockReader", ["Promise", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i) {
    var e, l = (function() {
        function t(t) {
            var r = this;
            if (!("getReader" in t)) throw new Error("No getReader method found on given object");
            this.$3 = t.getReader(), this.$1 = "", this.$2 = null, this.$4 = !1, this.$5 = "utf-8", this.$6 = "", this.$9 = !1, this.$8 = function() {
                return (e || (e = n("Promise"))).reject("Sorry, you are somehow using this too early.")
            }, this.$7 = new(e || (e = n("Promise")))(function(e, t) {
                r.$8 = e
            })
        }
        var r = t.prototype;
        return r.changeEncoding = function(t) {
            if (this.$2) throw new Error("Decoder already in use, encoding cannot be changed");
            this.$5 = t
        }, r.$10 = function() {
            if (!self.TextDecoder) throw new Error("TextDecoder is not supported here");
            return this.$2 || (this.$2 = new self.TextDecoder(this.$5)), this.$2
        }, r.$11 = function() {
            if (this.$9) throw new Error("Something else is already reading from this reader");
            this.$9 = !0
        }, r.$12 = function() {
            this.$9 = !1
        }, r.isDone = function() {
            return this.$4
        }, r.$13 = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                if (this.$6 !== "") {
                    var e = this.$6;
                    return this.$6 = "", e
                }
                if (this.isDone()) throw new Error("You cannot read from a stream that is done");
                var t = yield this.$3.read(), n = t.done, r = t.value;
                return this.$4 = n, n && this.$8(), r ? this.$10().decode(r, {
                    stream: !n
                }) : ""
            });

            function t() {
                return e.apply(this, arguments)
            }
            return t
        })(), r.readNextBlock = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                this.$11();
                var e = this.$13();
                return this.$12(), e
            });

            function t() {
                return e.apply(this, arguments)
            }
            return t
        })(), r.readUntilStringOrEnd = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                return yield this.readUntilOneOfStringOrEnd_DO_NOT_USE([e])
            });

            function t(t) {
                return e.apply(this, arguments)
            }
            return t
        })(), r.readUntilStringOrThrow = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                if (!e) throw new Error("cannot read empty string");
                this.$11();
                for (var t = "", n = 0; !this.isDone();)
                    if (t += yield this.$13(), !(t.length < e.length)) {
                        var r = t.substring(n).indexOf(e);
                        if (r !== -1) return r += n, this.$6 = t.substring(r + e.length), this.$12(), t.substring(0, r);
                        n = t.length - e.length + 1
                    } throw this.$6 = t, this.$12(), new Error("Breakpoint not found")
            });

            function t(t) {
                return e.apply(this, arguments)
            }
            return t
        })(), r.readUntilOneOfStringOrEnd_DO_NOT_USE = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                this.$11();
                for (var t = ""; !this.isDone();) {
                    t += yield this.$13();
                    for (var n = 0; n < e.length; n++) {
                        var r = e[n],
                            o = t.indexOf(r);
                        if (o !== -1) return this.$6 = t.substring(o + r.length), this.$12(), t.substring(0, o)
                    }
                }
                return this.$12(), t
            });

            function t(t) {
                return e.apply(this, arguments)
            }
            return t
        })(), r.waitUntilDone = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                return this.$7
            });

            function t() {
                return e.apply(this, arguments)
            }
            return t
        })(), t
    })();
    i.default = l
}), 66)