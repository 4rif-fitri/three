
import * as THREE from 'three'

export default class Camera {
    constructor(options) {
        // Utilities
        this.sizes = options.sizes

        // Create camera
        this.instance = new THREE.PerspectiveCamera(
            35,
            this.sizes.width / this.sizes.height,
            0.1,
            100
        )

        // Camera position
        this.instance.position.set(3, 3, 3)

        // Camera target
        this.instance.lookAt(0, 0, 0)
    }

    resize() {
        this.instance.aspect =
            this.sizes.width / this.sizes.height

        this.instance.updateProjectionMatrix()
    }
}
