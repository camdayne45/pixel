const airplane = document.getElementById('airplane');
const gift = document.getElementById('gift');
const card = document.getElementById('card');
const container = document.getElementById('game-container');

let planeX = -150;
let planeY = window.innerHeight * 0.2;
let state = 'flying'; 

function animate() {
    if (state === 'flying') {
        planeX += 5;
        airplane.style.left = planeX + 'px';

        // Thả quà ở giữa màn hình
        if (planeX > window.innerWidth / 2 - 50) {
            state = 'dropping';
            dropGift(planeX + 20, planeY + 20);
        }
    } 
    else if (state === 'circling') {
        const time = Date.now() * 0.0015;
        const radiusX = 250;
        const radiusY = 150;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        airplane.style.left = (centerX + Math.cos(time) * radiusX - 50) + 'px';
        airplane.style.top = (centerY + Math.sin(time) * radiusY - 25) + 'px';
        
        // Quay máy bay theo hướng lượn
        const angle = Math.atan2(Math.cos(time) * radiusY, -Math.sin(time) * radiusX);
        airplane.style.transform = `rotate(${angle}rad)`;
    }

    requestAnimationFrame(animate);
}

function dropGift(x, y) {
    gift.style.display = 'block';
    gift.style.left = x + 'px';
    gift.style.top = y + 'px';

    let currentY = y;
    const fall = setInterval(() => {
        currentY += 8;
        gift.style.top = currentY + 'px';

        if (currentY >= window.innerHeight / 2) {
            clearInterval(fall);
            explode(x, currentY);
        }
    }, 20);
}

function explode(x, y) {
    gift.style.display = 'none';

    // 1. Tạo máy bay giấy lượn xung quanh (ảnh paper_plane.png)
    for (let i = 0; i < 6; i++) {
        const pp = document.createElement('img');
        pp.src = 'paper_plane.png';
        pp.className = 'particle paper-plane-mini';
        pp.style.left = x + 'px';
        pp.style.top = y + 'px';
        container.appendChild(pp);

        const angle = (i / 6) * Math.PI * 2;
        let dist = 0;
        const movePP = setInterval(() => {
            dist += 3;
            const curTime = Date.now() * 0.002 + i;
            pp.style.left = (window.innerWidth/2 + Math.cos(curTime) * (150 + dist/5)) + 'px';
            pp.style.top = (window.innerHeight/2 + Math.sin(curTime) * (100 + dist/5)) + 'px';
            if (dist > 1000) { clearInterval(movePP); pp.remove(); }
        }, 20);
    }

    // 2. Tạo hoa anh đào bay ra
    for (let i = 0; i < 20; i++) {
        const flower = document.createElement('div');
        flower.className = 'particle';
        flower.style.width = '10px';
        flower.style.height = '10px';
        flower.style.backgroundColor = '#ffb7c5'; // Màu hoa anh đào
        flower.style.left = x + 'px';
        flower.style.top = y + 'px';
        container.appendChild(flower);

        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 5;
        let fx = x, fy = y;
        const moveF = setInterval(() => {
            fx += Math.cos(angle) * speed;
            fy += Math.sin(angle) * speed;
            flower.style.left = fx + 'px';
            flower.style.top = fy + 'px';
            flower.style.opacity = parseFloat(flower.style.opacity || 1) - 0.01;
            if (flower.style.opacity <= 0) { clearInterval(moveF); flower.remove(); }
        }, 20);
    }

    // Hiện thiệp
    card.style.transform = 'translate(-50%, -50%) scale(1)';
    state = 'circling';
}

animate();