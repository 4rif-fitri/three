
import * as THREE from 'three'

import Sizes from './Utils/Sizes.js'
import Time from './Utils/Time.js'
import Camera from './Camera.js'
import Renderer from './Renderer.js'
import World from './World.js'
import Controls from './Controls.js'
import Debug from './Utils/Debug.js'

export default class Application {
	constructor(options) {
		this.canvas = options.canvas

		// Utilities
		this.sizes = new Sizes()
		this.time = new Time()

		// Scene
		this.scene = new THREE.Scene()
		this.scene.background = new THREE.Color(0xff914d)

		// Camera
		this.camera = new Camera({
			sizes: this.sizes
		})

		this.controls = new Controls({
			camera: this.camera.instance,
			canvas: this.canvas
		})

		this.renderer = new Renderer({
			canvas: this.canvas,
			sizes: this.sizes
		})

		// World
		this.debug = new Debug()

		this.world = new World({
			scene: this.scene,
			debug: this.debug
		})

		// Events
		this.time.on('tick', () => {
			this.update()
		})

		this.sizes.on('resize', () => {
			this.resize()
		})
	}

	update() {
		this.world.update()

		this.renderer.render(
			this.scene,
			this.camera.instance
		)
	}

	resize() {
		this.world.update()
		this.controls.update()

		// Renderer
		this.renderer.setSize(
			this.sizes.width,
			this.sizes.height
		)
	}
}
