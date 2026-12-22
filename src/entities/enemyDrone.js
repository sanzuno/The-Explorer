export function makeDrone(k, initialPos) {
    return k.make([
        k.pos(initialPos),
        k.sprite("drone", { anim: "flying"}),
        k.area({ shape: new k.Rect(k.vec2(0), 12, 12) }),
        k.anchor("center"),
        k.body({ gravityScale: 0}),
        k.offscreen({ distance:400 }),
    ])
}