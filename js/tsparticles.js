tsParticles.load({
  id: "tsparticles",
  options: {
    particles: {
      number: {
        value: 1150,
        density: {
          enable: true,
        },
      },
      color: {
        value: "#ff0000",
        animation: {
          enable: true,
          speed: 180,
          sync: true,
        },
      },
      shape: {
        type: "square",
      },
      opacity: {
        value: 0.5,
      },
      size: {
        value: { min: 10, max: 50 },
        animation: {
          enable: true,
          speed: 5,
          sync: true,
          startValue: "random",
          destroy: "max",
        },
      },
      move: {
        enable: false,
        speed: { min: 5, max: 10 },
        direction: "left",
        outModes: "destroy",
      },
    },
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "trail",
        },
      },
      modes: {
        trail: {
          delay: 0.002,
          quantity: 2,
        },
      },
    },
    background: {
      color: "#101921",
      image: "url('/assets/imagenes/fondo-hero.png')",
      position: "50% 50%",
      repeat: "no-repeat",
      size: "cover",
    },
    backgroundMask: {
      enable: true,
      cover: {
        color: "#101921",
      },
    },
    fullScreen: {
      enable: false,
    },
  },
});
