
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export default class Controls {
    constructor(options) {
        this.camera = options.camera
        this.canvas = options.canvas

        this.setInstance()
    }

    setInstance() {
        this.instance = new OrbitControls(
            this.camera,
            this.canvas
        )

        // Smooth movement
        this.instance.enableDamping = true
        this.instance.dampingFactor = 0.05

        // Enable controls
        this.instance.enableRotate = true
        this.instance.enableZoom = true
        this.instance.enablePan = true

        // Zoom limit
        this.instance.minDistance = 2
        this.instance.maxDistance = 10
    }

    update() {
        this.instance.update()
    }
}
