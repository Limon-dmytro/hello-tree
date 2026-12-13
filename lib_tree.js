function drawTree(ctx, x, grouY, height = 140, width = 90) {
    const tiers = 3;
    const tierHeight = height / tiers;

    ctx.save();

    const truW = width * 0.18;
    const truH = height * 0.16;
    ctx.fillStyle = '#4a2e1b';
    ctx.fillRect(
        x - truW / 2,
        grouY - truH,
        truW,
        truH
    );

    const baseY = grouY - truH * 0.7;
    const colors = ['#14452f', '#1b5e3f', '#40916c'];
    const ballColor = ['#ff4d4d', '#ffd166', '#4ea8de', 'f78c6b', '#c77dff'];
    const ballRadius = Math.max(3, Math.min(width, height) * 0.045);

    for (let i = 0; i < tiers; i++) {
        const scale = 1 - i * 0.22;
        const curW = width * scale;
        const yBottom = baseY - i * (tierHeight * 0.65);
        const yTop = yBottom - tierHeight * 1.15;

        ctx.beginPath();
        ctx.moveTo(x, yTop);
        ctx.lineTo(x - curW / 2, yBottom);
        ctx.lineTo(x + curW / 2, yBottom);
        ctx.closePath();

        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();

        const h = yBottom - yTop;
        const spreX = curW * 0.24;
        const position = [
            {bx: x - spreX, by: yTop + h * 0.72},
            {bx: x + spreX, by: yTop + h * 0.62},
            {bx: x, by: yTop + h * 0.42}
        ];

        for ( let b = 0; b < position.length; b++) {
            const color = ballColor[(i * 2 + b) % ballColor.length];
            ctx.beginPath();
            ctx.arc(position[b].bx, position[b].by, ballRadius, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        }
    }

    ctx.restore();
}