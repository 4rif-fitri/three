
import * as THREE from 'three'

export default class World {
    constructor(options) {
        this.scene = options.scene
        this.debug = options.debug

        this.setTextures()
        this.setLights()
        this.setGround()
        this.setObjects()
        this.setDebug()
    }

    // =========================
    // LIGHTS
    // =========================

    setLights() {
        // Ambient Light
        this.ambientLight = new THREE.AmbientLight(
            0xffffff,
            1
        )

        this.scene.add(this.ambientLight)

        // Directional Light
        this.directionalLight = new THREE.DirectionalLight(
            0xffffff,
            3
        )

        this.directionalLight.position.set(3, 5, 3)

        // Aktifkan shadow
        this.directionalLight.castShadow = true

        // Shadow resolution
        this.directionalLight.shadow.mapSize.set(2048, 2048)

        // Shadow camera
        this.directionalLight.shadow.camera.left = -10
        this.directionalLight.shadow.camera.right = 10
        this.directionalLight.shadow.camera.top = 10
        this.directionalLight.shadow.camera.bottom = -10

        this.directionalLight.shadow.camera.near = 0.1
        this.directionalLight.shadow.camera.far = 30

        this.directionalLight.shadow.normalBias = 0.02

        this.scene.add(this.directionalLight)
    }

    setGround() {
        const geometry = new THREE.PlaneGeometry(
            100,
            100
        )

        const material = new THREE.MeshStandardMaterial({
            color: 0xff914d,
            roughness: 1,
            metalness: 0
        })

        this.ground = new THREE.Mesh(
            geometry,
            material
        )

        // Putarkan supaya menjadi lantai
        this.ground.rotation.x = -Math.PI * 0.5

        // Letakkan sedikit di bawah objek
        this.ground.position.y = -0.51

        // Ground menerima shadow
        this.ground.receiveShadow = true

        this.scene.add(this.ground)
    }

    // =========================
    // OBJECTS
    // =========================

    setObjects() {
        this.setCube()
        this.setSphere()
        this.setTorus()
        this.setGridHelper()
    }

    // =========================
    // CUBE
    // =========================

    setTextures() {
        this.textureLoader = new THREE.TextureLoader()
        this.woodTexture = this.textureLoader.load(
            '/textures/wood.png'
        )
        this.woodTexture.colorSpace = THREE.SRGBColorSpace

    }

    setCube() {
        const geometry = new THREE.BoxGeometry(1, 1, 1)

        geometry.setAttribute(
            'uv2',
            new THREE.BufferAttribute(
                geometry.attributes.uv.array,
                2
            )
        )

        const material = new THREE.MeshStandardMaterial({
            map: this.woodTexture,

            normalMap: this.woodTexture,

            roughnessMap: this.woodTexture,

            metalnessMap: this.woodTexture,

            aoMap: this.woodTexture,

            roughness: 1,
            metalness: 1,

            aoMapIntensity: 1
        })

        this.cube = new THREE.Mesh(geometry, material)
        this.cube.castShadow = true
        this.cube.position.z = 1

        const edges = new THREE.EdgesGeometry(geometry)

        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x000000
        })

        this.cubeOutline = new THREE.LineSegments(
            edges,
            lineMaterial
        )

        this.cube.add(this.cubeOutline)

        this.scene.add(this.cube)
    }

    // =========================
    // SPHERE
    // =========================

    setSphere() {
        const geometry = new THREE.SphereGeometry(
            0.5, 32, 32
        )

        const material = new THREE.MeshStandardMaterial({
            color: 0x0088ff,
            roughness: 0.5,
            metalness: 0.2
        })

        this.sphere = new THREE.Mesh(geometry, material)

        this.sphere.castShadow = true

        this.sphere.position.x = -1.2

        this.scene.add(this.sphere)
    }

    // =========================
    // TORUS
    // =========================

    setTorus() {
        const geometry = new THREE.TorusGeometry(
            0.5, 0.2, 10, 150
        )

        const material = new THREE.MeshStandardMaterial({
            color: 0xff6600,
            roughness: 0.4,
            metalness: 0.3
        })

        this.torus = new THREE.Mesh(geometry, material)

        this.torus.castShadow = true

        this.torus.position.x = 1

        this.scene.add(this.torus)
    }

    // =========================
    // GRID
    // =========================

    setGridHelper() {
        this.grid = new THREE.GridHelper(
            0,
            0,
            0x444444,
            0x888888
        )

        this.scene.add(this.grid)
    }

    // =========================
    // DEBUG GUI
    // =========================

    setDebug() {
        if (!this.debug.active) return

        // CUBE
        const cubeFolder = this.debug.ui.addFolder('Cube')

        cubeFolder.add(
            this.cube.position,
            'x'
        ).min(-5).max(5).step(0.1).name('Position X')

        cubeFolder.add(
            this.cube.position,
            'y'
        ).min(-5).max(5).step(0.1).name('Position Y')

        cubeFolder.add(
            this.cube.position,
            'z'
        ).min(-5).max(5).step(0.1).name('Position Z')

        cubeFolder.add(
            this.cube.rotation,
            'y'
        ).min(-Math.PI).max(Math.PI).step(0.01).name('Rotation Y')

        cubeFolder.addColor(
            this.cube.material,
            'color'
        ).name('Color')


        // SPHERE
        const sphereFolder = this.debug.ui.addFolder('Sphere')

        sphereFolder.add(
            this.sphere.position,
            'x'
        ).min(-5).max(5).step(0.1).name('Position X')

        sphereFolder.add(
            this.sphere.position,
            'y'
        ).min(-5).max(5).step(0.1).name('Position Y')

        sphereFolder.add(
            this.sphere.rotation,
            'y'
        ).min(-Math.PI).max(Math.PI).step(0.01).name('Rotation Y')

        sphereFolder.addColor(
            this.sphere.material,
            'color'
        ).name('Color')


        // TORUS
        const torusFolder = this.debug.ui.addFolder('Torus')

        torusFolder.add(
            this.torus.position,
            'x'
        ).min(-5).max(5).step(0.1).name('Position X')

        torusFolder.add(
            this.torus.position,
            'y'
        ).min(-5).max(5).step(0.1).name('Position Y')

        torusFolder.add(
            this.torus.rotation,
            'y'
        ).min(-Math.PI).max(Math.PI).step(0.01).name('Rotation Y')

        torusFolder.addColor(
            this.torus.material,
            'color'
        ).name('Color')


        // LIGHTING
        const lightFolder = this.debug.ui.addFolder('Lighting')

        lightFolder.add(
            this.ambientLight,
            'intensity'
        ).min(0).max(3).step(0.1).name('Ambient Light')

        lightFolder.add(
            this.directionalLight,
            'intensity'
        ).min(0).max(5).step(0.1).name('Directional Light')


        // GRID
        const gridFolder = this.debug.ui.addFolder('Grid')

        gridFolder.add(
            this.grid,
            'visible'
        ).name('Show Grid')

        // OUTLINE
        const outlineFolder = this.debug.ui.addFolder('Cube Outline')

        outlineFolder.add(
            this.cubeOutline,
            'visible'
        ).name('Show Outline')
    }

    // =========================
    // ANIMATION
    // =========================

    update() {
        this.cube.rotation.y += 0.01
        this.cube.rotation.x -= 0.01

        this.sphere.rotation.x += 0.01
        this.sphere.rotation.y += 0.01

        this.torus.rotation.x += 0.01
        this.torus.rotation.y += 0.01
    }
}
