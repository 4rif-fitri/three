
export default class Time {
	constructor() {
		this.start = Date.now()
		this.current = this.start

		this.elapsed = 0
		this.delta = 0

		this.listeners = {}

		this.tick()
	}

	// Register event
	on(event, callback) {
		if (!this.listeners[event]) {
			this.listeners[event] = []
		}

		this.listeners[event].push(callback)
	}

	// Remove event
	off(event, callback) {
		if (!this.listeners[event]) return

		this.listeners[event] =
			this.listeners[event].filter(
				listener => listener !== callback
			)
	}

	// Execute event
	trigger(event) {
		if (!this.listeners[event]) return

		this.listeners[event].forEach(callback => {
			callback()
		})
	}

	// Animation loop
	tick() {
		const currentTime = Date.now()

		this.delta = currentTime - this.current
		this.current = currentTime

		this.elapsed = this.current - this.start

		this.trigger('tick')

		window.requestAnimationFrame(() => {
			this.tick()
		})
	}
}
