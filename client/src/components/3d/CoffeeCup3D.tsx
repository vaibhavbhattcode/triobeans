import React, { useEffect, useRef } from 'react';

export const CoffeeCup3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle steam system
    const steamParticles: { x: number; y: number; size: number; speedY: number; opacity: number; life: number }[] = [];
    for (let i = 0; i < 35; i++) {
      steamParticles.push({
        x: width / 2 + (Math.random() - 0.5) * 60,
        y: height * 0.45 + Math.random() * 80,
        size: Math.random() * 14 + 6,
        speedY: Math.random() * 0.8 + 0.4,
        opacity: Math.random() * 0.4 + 0.1,
        life: Math.random() * 100
      });
    }

    // Floating coffee beans particles
    const floatingBeans: { x: number; y: number; radius: number; speedX: number; speedY: number; angle: number }[] = [];
    for (let i = 0; i < 18; i++) {
      floatingBeans.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 8 + 4,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        angle: Math.random() * Math.PI * 2
      });
    }

    let angleY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      angleY += 0.008;

      const centerX = width / 2;
      const centerY = height * 0.58;

      // Ambient radial spotlight glow
      const radialGradient = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 240);
      radialGradient.addColorStop(0, 'rgba(212, 175, 55, 0.25)');
      radialGradient.addColorStop(0.5, 'rgba(117, 81, 65, 0.1)');
      radialGradient.addColorStop(1, 'rgba(11, 7, 5, 0)');
      ctx.fillStyle = radialGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 240, 0, Math.PI * 2);
      ctx.fill();

      // Render Floating Coffee Beans in background
      floatingBeans.forEach(bean => {
        bean.x += bean.speedX;
        bean.y += bean.speedY;
        bean.angle += 0.01;
        if (bean.x < 0) bean.x = width;
        if (bean.x > width) bean.x = 0;
        if (bean.y < 0) bean.y = height;
        if (bean.y > height) bean.y = 0;

        ctx.save();
        ctx.translate(bean.x, bean.y);
        ctx.rotate(bean.angle);
        ctx.fillStyle = 'rgba(61, 38, 26, 0.4)';
        ctx.beginPath();
        ctx.ellipse(0, 0, bean.radius * 1.4, bean.radius, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -bean.radius * 0.8);
        ctx.quadraticCurveTo(2, 0, 0, bean.radius * 0.8);
        ctx.stroke();
        ctx.restore();
      });

      // Render Animated Coffee Steam
      steamParticles.forEach(p => {
        p.y -= p.speedY;
        p.x += Math.sin(p.life * 0.05) * 0.6;
        p.life += 1;
        if (p.y < height * 0.15) {
          p.y = centerY - 50;
          p.x = centerX + (Math.random() - 0.5) * 50;
          p.life = 0;
        }

        const steamGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        steamGrad.addColorStop(0, `rgba(244, 235, 225, ${p.opacity * 0.8})`);
        steamGrad.addColorStop(1, 'rgba(244, 235, 225, 0)');
        ctx.fillStyle = steamGrad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render 3D Luxury Ceramic Coffee Cup
      ctx.save();
      ctx.translate(centerX, centerY);

      // Cup Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.ellipse(0, 95, 110, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Saucer Base
      const saucerGrad = ctx.createLinearGradient(-120, 70, 120, 90);
      saucerGrad.addColorStop(0, '#231713');
      saucerGrad.addColorStop(0.5, '#D4AF37');
      saucerGrad.addColorStop(1, '#120C0A');
      ctx.fillStyle = saucerGrad;
      ctx.beginPath();
      ctx.ellipse(0, 75, 120, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Cup Body
      const cupGrad = ctx.createLinearGradient(-90, -40, 90, 60);
      cupGrad.addColorStop(0, '#1E130E');
      cupGrad.addColorStop(0.3, '#3A271F');
      cupGrad.addColorStop(0.7, '#2A1B14');
      cupGrad.addColorStop(1, '#120C0A');

      ctx.beginPath();
      ctx.moveTo(-75, -40);
      ctx.bezierCurveTo(-85, 30, -55, 65, 0, 68);
      ctx.bezierCurveTo(55, 65, 85, 30, 75, -40);
      ctx.closePath();
      ctx.fillStyle = cupGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Gold Emblem Band on Cup
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 10, 68, 12, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Trio Beans Stamp
      ctx.fillStyle = '#D4AF37';
      ctx.font = 'bold 11px "Playfair Display", serif';
      ctx.textAlign = 'center';
      ctx.fillText('TRIO BEANS', 0, 14);

      // Handle
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(82, 5, 28, Math.PI * 0.25, Math.PI * 1.75, false);
      ctx.stroke();

      // Cup Rim Top
      const rimGrad = ctx.createLinearGradient(-75, -40, 75, -40);
      rimGrad.addColorStop(0, '#D4AF37');
      rimGrad.addColorStop(0.5, '#FFF6D6');
      rimGrad.addColorStop(1, '#D4AF37');
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.ellipse(0, -40, 75, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rich Espresso Liquid Surface
      const liquidGrad = ctx.createRadialGradient(0, -40, 5, 0, -40, 68);
      liquidGrad.addColorStop(0, '#5C3826');
      liquidGrad.addColorStop(0.6, '#3A2013');
      liquidGrad.addColorStop(1, '#1A0D07');
      ctx.fillStyle = liquidGrad;
      ctx.beginPath();
      ctx.ellipse(0, -40, 70, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Golden Crema Latte Art Swirl
      ctx.strokeStyle = '#E6C687';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, -40, 25, 7, 0.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] md:h-[520px] flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
};
