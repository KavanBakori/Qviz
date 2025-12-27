import { useEffect, useRef } from 'react';

// WavyGrid Component
function WavyGrid() {
    const canvasRef = useRef(null);
    const timeRef = useRef(0);
    const dimensionsRef = useRef({ width: 0, height: 0 });

    const GRID_SIZE = 40;
    const WAVE_AMPLITUDE = 15;
    const WAVE_FREQUENCY = 0.02;

    const getWaveOffset = (x, y, t) => {
        const diagonal = (x + y) / 2;
        const offset = Math.sin((diagonal * WAVE_FREQUENCY) - (t * 0.05)) * WAVE_AMPLITUDE;
        return offset;
    };

    const drawGrid = (ctx, width, height, time) => {
        ctx.fillStyle = '#141414ff';
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;

        // Draw vertical lines
        for (let x = 0; x < width + GRID_SIZE; x += GRID_SIZE) {
            ctx.beginPath();

            for (let y = 0; y < height; y += 2) {
                const waveOffset = getWaveOffset(x, y, time);
                const newX = x + waveOffset;

                if (y === 0) {
                    ctx.moveTo(newX, y);
                } else {
                    ctx.lineTo(newX, y);
                }
            }

            ctx.stroke();
        }

        // Draw horizontal lines
        for (let y = 0; y < height + GRID_SIZE; y += GRID_SIZE) {
            ctx.beginPath();

            for (let x = 0; x < width; x += 2) {
                const waveOffset = getWaveOffset(x, y, time);
                const newY = y + waveOffset;

                if (x === 0) {
                    ctx.moveTo(x, newY);
                } else {
                    ctx.lineTo(x, newY);
                }
            }

            ctx.stroke();
        }
    };

    useEffect(() => {
        const updateDimensions = () => {
            dimensionsRef.current = {
                width: window.innerWidth,
                height: window.innerHeight,
            };

            const canvas = canvasRef.current;
            if (canvas) {
                canvas.width = dimensionsRef.current.width;
                canvas.height = dimensionsRef.current.height;
            }
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        const animate = () => {
            timeRef.current += 1;
            drawGrid(ctx, dimensionsRef.current.width, dimensionsRef.current.height, timeRef.current);
            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="block bg-[#0a0e27]"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -10,
            }}
        />
    );
}


export default WavyGrid;
