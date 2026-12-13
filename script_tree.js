const canvas = document.getElementById('showCanv');
const snowflake = canvas.getContext('2d');
const sky = document.querySelector('.sky');

let width;
let height;
let snowflakes = [];

function resize() {
    width = canvas.width = sky.clientWidth;
    height = canvas.height = sky.clientHeight;
}

window.addEventListener('resize', resize);
resize();

class Snowflakem {
    constructor() {
        this.reset(true)
    }

    reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -10;
        this.radius = Math.random() * 3 + 1.5;
        this.spedX = Math.random() * 1.5 + 0.5;
        this.spedY = Math.random() * 0.6 - 0.3;
        this.opaci = Math.random() * 0.6 + 0.4;
    }

    update() {
        this.y += this.spedY;
        this.x += this.spedX;

        if (this.x > width) {
            this.x = 0;
        }
        if (this.x < 0) {
            this.x = width;
        }
        if (this.y + this.radius >= height) {
            this.reset();
        }
    }

    draw() {
        snowflake.beginPath();
        snowflake.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        snowflake.fillStyle = `rgba(255, 255, 255, ${this.opaci})`;
        snowflake.fill();
    }
}

function init() {
    snowflakes = [];
    const count = Math.floor(width / 8);
    for (let i = 0; i < count; i++) {
        snowflakes.push(new Snowflakem());
    }
}

function animate() {
    snowflake.clearRect(0, 0, width, height);
    for (const flake of snowflakes) {
        flake.update();
        flake.draw();
    }

    const treeH = 358;
    const treeW = 192;
    const treeGrou = height;
    
    drawTree(snowflake, width * 0.28, treeGrou, treeH, treeW);
    drawTree(snowflake, width * 0.72, treeGrou, treeH, treeW);

    requestAnimationFrame(animate);
}

init();
animate();


