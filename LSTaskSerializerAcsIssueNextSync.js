__d("LSTaskSerializerAcsIssueNextSync", ["LSBase64Encode.nop", "LSGetCurrentTokenPoolState", "LSIssueNextSync", "LSVoprfBlind.nop", "LSVoprfCreateNonce.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return t.db.table(310).fetch([
                    [
                        [e[0]]
                    ]
                ]).next().then(function(e, o) {
                    var a, i = e.done,
                        l = e.value;
                    return i ? ((function(e) {
                        t.logger(e).mustfix(e)
                    })("Request context for the passed task_id was not found"), a = [void 0, void 0, void 0], r[0] = a[0], r[1] = a[1], r[2] = a[2]) : (o = l.item, t.sequence([function(e) {
                        return r[9] = o.projectName, r[10] = o.maxClientTokenPoolSize, t.storedProcedure(n("LSGetCurrentTokenPoolState"), r[9]).then(function(e) {
                            var t;
                            return t = e, r[4] = t[0], r[5] = t[1], t
                        })
                    }, function(e) {
                        var o;
                        return t.i64.eq(r[4], t.i64.cast([0, 0])) || t.i64.eq(r[4], t.i64.cast([0, 1])) ? t.resolve((r[11] = new t.Map, r[11].set("project_name", r[9]), r[12] = t.toJSON(r[11]), o = [r[12], t.i64.cast([0, 351]), void 0], r[6] = o[0], r[7] = o[1], r[8] = o[2])) : t.sequence([function(e) {
                            return r[11] = t.i64.of_float(Date.now()), t.islc(t.sortBy(t.filter(t.db.table(307).fetch(), function(e) {
                                return e.projectName === r[9] && t.i64.gt(e.expirationTimestampMs, r[11])
                            }), [
                                ["expirationTimestampMs", "DESC"]
                            ]), 0, t.i64.to_float(t.i64.cast([0, 1]))).next().then(function(e, o) {
                                var a, i = e.done,
                                    l = e.value;
                                return i ? ((function(e) {
                                    t.logger(e).mustfix(e)
                                })("A config for the passed project name was not found"), r[16] = new t.Map, r[16].set("project_name", r[9]), r[16].set("max_client_token_pool_size", r[10]), r[17] = t.toJSON(r[16]), a = [r[17], t.i64.cast([0, 362]), void 0], r[12] = a[0], r[13] = a[1], r[14] = a[2]) : (o = l.item, t.sequence([function(e) {
                                    return r[24] = o.configId, r[16] = o.maxEvals, r[26] = o.tokenPollFrequencyMs, r[25] = o.maxClientTokenPoolSize, r[17] = t.i64.sub(r[10], r[5]), r[23] = t.i64.lt(r[16], r[17]) ? r[16] : r[17], r[18] = t.createArray(), t.i64.gt(r[23], t.i64.cast([0, 0])) ? t.loopAsync(r[23], function(e) {
                                        return r[27] = e, t.sequence([function(e) {
                                            return t.nativeOperation(n("LSVoprfCreateNonce.nop")).then(function(e) {
                                                var t;
                                                return t = e, r[28] = t[0], t
                                            })
                                        }, function(e) {
                                            return t.blobs.neq(r[28], void 0) ? t.sequence([function(e) {
                                                return t.nativeOperation(n("LSVoprfBlind.nop"), r[28]).then(function(e) {
                                                    var t;
                                                    return t = e, r[29] = t[0], r[30] = t[1], t
                                                })
                                            }, function(e) {
                                                return t.blobs.neq(r[29], void 0) && t.blobs.neq(r[30], void 0) ? t.sequence([function(e) {
                                                    return r[31] = t.i64.cast([-1, 4294967295]), t.db.table(308).peekNextAutoIncrementId().then(function(e) {
                                                        return r[31] = e
                                                    })
                                                }, function(e) {
                                                    return t.db.table(308).add({
                                                        tokenId: void 0,
                                                        blindedNonce: r[29],
                                                        blindingFactor: r[30],
                                                        nonce: r[28],
                                                        configId: r[24]
                                                    })
                                                }, function(e) {
                                                    return t.db.table(308).fetch([
                                                        [
                                                            [r[31]]
                                                        ]
                                                    ]).next().then(function(e, n) {
                                                        var o = e.done,
                                                            a = e.value;
                                                        return o ? r[32] = t.i64.cast([-1, 4294967295]) : (n = a.item, r[32] = n.tokenId)
                                                    })
                                                }, function(e) {
                                                    return t.i64.eq(r[32], t.i64.cast([-1, 4294967295])) ? t.sequence([function(e) {
                                                        return t.islc(t.db.table(308).fetchDesc([
                                                            [
                                                                [{
                                                                    gt: t.i64.cast([0, 0])
                                                                }]
                                                            ]
                                                        ]), 0, t.i64.to_float(t.i64.cast([0, 1]))).next().then(function(e, n) {
                                                            var o = e.done,
                                                                a = e.value;
                                                            return o ? r[37] = t.i64.cast([-1, 4294967295]) : (n = a.item, r[37] = n.tokenId)
                                                        })
                                                    }, function(e) {
                                                        return r[34] = r[37]
                                                    }]) : t.resolve(r[34] = r[32])
                                                }, function(e) {
                                                    return t.nativeOperation(n("LSBase64Encode.nop"), r[29]).then(function(e) {
                                                        var t;
                                                        return t = e, r[35] = t[0], t
                                                    })
                                                }, function(e) {
                                                    return r[36] = new t.Map, r[36].set("id", r[34]), r[36].set("data", r[35] == null ? "" : r[35]), r[37] = (r[18].push(r[36]), r[18])
                                                }]) : t.resolve()
                                            }]) : t.resolve()
                                        }])
                                    }) : t.resolve()
                                }, function(e) {
                                    var o;
                                    return r[19] = t.i64.of_int32(r[18].length), t.i64.gt(r[19], t.i64.cast([0, 0])) ? t.resolve((r[27] = new t.Map, r[27].set("project_name", r[9]), r[27].set("config_id", r[24]), r[27].set("blinded_nonces", r[18]), r[28] = t.toJSON(r[27]), o = [r[28], t.i64.cast([0, 354]), void 0], r[20] = o[0], r[21] = o[1], r[22] = o[2])) : t.sequence([function(e) {
                                        var o;
                                        return t.i64.neq(r[26], void 0) ? t.sequence([function(e) {
                                            var o;
                                            return t.i64.neq(r[25], void 0) ? t.sequence([function(e) {
                                                return (function(e) {
                                                    t.logger(e).info(e)
                                                })(["Already have the max number of tokens. Scheduling next ACS token sync locally for project: ", r[9]].join("")), t.storedProcedure(n("LSIssueNextSync"), r[25], r[9], r[26], !1)
                                            }, function(e) {
                                                var t;
                                                return t = [void 0, void 0, void 0], r[30] = t[0], r[31] = t[1], r[32] = t[2], t
                                            }]) : t.resolve(((function(e) {
                                                t.logger(e).info(e)
                                            })(["token_poll_frequency is nonnull but max_client_token_pool_size is null. Already have the max number of tokens. Scheduling the next ACS token sync for project: ", r[9]].join("")), r[33] = new t.Map, r[33].set("project_name", r[9]), r[33].set("max_client_token_pool_size", r[10]), r[34] = t.toJSON(r[33]), o = [r[34], t.i64.cast([0, 362]), void 0], r[30] = o[0], r[31] = o[1], r[32] = o[2]))
                                        }, function(e) {
                                            var t;
                                            return t = [r[30], r[31], r[32]], r[27] = t[0], r[28] = t[1], r[29] = t[2], t
                                        }]) : t.resolve(((function(e) {
                                            t.logger(e).info(e)
                                        })(["Already have the max number of tokens. Scheduling the next ACS token sync for project: ", r[9]].join("")), r[30] = new t.Map, r[30].set("project_name", r[9]), r[30].set("max_client_token_pool_size", r[10]), r[31] = t.toJSON(r[30]), o = [r[31], t.i64.cast([0, 362]), void 0], r[27] = o[0], r[28] = o[1], r[29] = o[2]))
                                    }, function(e) {
                                        var t;
                                        return t = [r[27], r[28], r[29]], r[20] = t[0], r[21] = t[1], r[22] = t[2], t
                                    }])
                                }, function(e) {
                                    var t;
                                    return t = [r[20], r[21], r[22]], r[12] = t[0], r[13] = t[1], r[14] = t[2], t
                                }]))
                            })
                        }, function(e) {
                            var t;
                            return t = [r[12], r[13], r[14]], r[6] = t[0], r[7] = t[1], r[8] = t[2], t
                        }])
                    }, function(e) {
                        var t;
                        return t = [r[6], r[7], r[8]], r[0] = t[0], r[1] = t[1], r[2] = t[2], t
                    }]))
                })
            }, function(e) {
                var t;
                return t = [r[0], r[1], r[2]], o[0] = t[0], o[1] = t[1], o[2] = t[2], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSAnonymousCredentialsTaskSerializerAcsIssueNextSyncStoredProcedure", e.__tables__ = ["acs_request_context", "secure_acs_configurations", "secure_acs_blinded_tokens"], a.exports = e
}), null)