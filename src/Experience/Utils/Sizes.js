
export default class Sizes {
	constructor() {
		this.width = window.innerWidth
		this.height = window.innerHeight

		this.listeners = {}

		window.addEventListener('resize', () => {
			this.width = window.innerWidth
			this.height = window.innerHeight

			this.trigger('resize')
		})
	}

	on(event, callback) {
		if (!this.listeners[event]) {
			this.listeners[event] = []
		}

		this.listeners[event].push(callback)
	}

	off(event, callback) {
		if (!this.listeners[event]) return

		this.listeners[event] =
			this.listeners[event].filter(
				listener => listener !== callback
			)
	}

	trigger(event) {
		if (!this.listeners[event]) return

		this.listeners[event].forEach(callback => {
			callback()
		})
	}
}
