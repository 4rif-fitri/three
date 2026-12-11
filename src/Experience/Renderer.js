
import * as THREE from 'three'

export default class Renderer {
    constructor(options) {
        this.canvas = options.canvas
        this.sizes = options.sizes

        this.setInstance()
    }

    setInstance() {
        this.instance = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true
        })

        this.instance.shadowMap.enabled = true

        this.instance.shadowMap.type = THREE.PCFSoftShadowMap

        this.instance.setSize(
            this.sizes.width,
            this.sizes.height
        )

        this.instance.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        )
    }

    resize() {
        this.instance.setSize(
            this.sizes.width,
            this.sizes.height
        )
    }

    render(scene, camera) {
        this.instance.render(scene, camera)
    }
}
