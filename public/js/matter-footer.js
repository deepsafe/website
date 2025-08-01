function renderFooter() {
  let Engine = Matter.Engine,
    Body = Matter.Body,
    Common = Matter.Common,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Composite = Matter.Composite,
    Events = Matter.Events,
    Bodies = Matter.Bodies;

  // create engine
  let engine = Engine.create(),
    world = engine.world;

  const containerWidth = window.innerWidth < 768 ? window.innerWidth : window.innerWidth < 976 ? 750 : window.innerWidth < 1200 ? 1000 : 1300
  const renderHeight = 500
  const circleSize = window.innerWidth < 768 ? 50 : 90
  console.log({
    containerWidth,
    renderHeight,
    circleSize
  })


  // create renderer
  let render = Render.create({
    element: document.getElementById('footer'),
    engine: engine,
    options: {
      width: window.innerWidth,
      height: renderHeight,
      showAngleIndicator: false,
      wireframes: false,
      optimizeClipping: true,
      claarCanvas: true,
      background: 'transparent',
    }
  });

  Render.run(render);

  // create runner
  let runner = Runner.create();
  Runner.run(runner, engine);

  // add bodies
  Composite.add(world, [
    //Bodies.rectangle(window.innerWidth / 2, -50, window.innerWidth, 100, { isStatic: true, friction: 0, render: { fillStyle: '#000' } }),
    Bodies.rectangle(window.innerWidth / 2, renderHeight + 50, window.innerWidth, 100, { isStatic: true, friction: 0, render: { fillStyle: '#000' } }),
    Bodies.rectangle(window.innerWidth + 10, renderHeight / 2, 20, renderHeight, { isStatic: true, friction: 0, render: { fillStyle: '#000' } }),
    Bodies.rectangle(-10, renderHeight / 2, 20, renderHeight, { isStatic: true, friction: 0, render: { fillStyle: '#000' } }),
  ]);

  const circleOptions = (path) => ({
    restitution: window.innerWidth > 768 ? 1.0 : 0.4,
    friction: 0.0006,
    density: 0.00008,
    frictionAir: 0.0002,
    slop: 0.5,
    render: {
      sprite: {
        texture: path,
        xScale: circleSize * 2 / 191,
        yScale: circleSize * 2 / 191
      }
    }
  })

  const btc = Bodies.circle(window.innerWidth / 2 - containerWidth / 2, 430, circleSize, circleOptions('/images/btc.svg'));
  const atom = Bodies.circle(window.innerWidth / 2 + containerWidth / 2, 400, circleSize, circleOptions('/images/btc.svg'));
  const earth = Bodies.circle(window.innerWidth / 2 - containerWidth / 4, 150, circleSize, circleOptions('/images/earth.svg'));
  const human = Bodies.circle(window.innerWidth / 2 + containerWidth / 2, 150, circleSize, circleOptions('/images/human.svg'));
  const wallet = Bodies.circle(window.innerWidth / 2 + containerWidth / 4, 150, circleSize, circleOptions('/images/wallet.svg'));
  const swap = Bodies.circle(window.innerWidth / 2 - containerWidth / 4, 220, circleSize, circleOptions('/images/swap.svg'));
  const sparkle = Bodies.circle(window.innerWidth / 2 + containerWidth / 4, 250, circleSize, circleOptions('/images/sparkle.svg'));
  const network = Bodies.circle(window.innerWidth / 2 - containerWidth / 4, 150, circleSize, circleOptions('/images/network.svg'));
  const doge = Bodies.circle(window.innerWidth / 2 - containerWidth / 4, 250, circleSize, circleOptions('/images/doge.png'));

  Composite.add(world, [
    btc, human, earth, atom, sparkle, wallet, swap, network, doge
  ]);

  // Events.on(engine, 'beforeUpdate', function () {
  //   const bodies = Composite.allBodies(world);
  //   bodies.forEach(body => {
  //     if (!body.isStatic) {
  //       Body.applyForce(body, body.position, {
  //         x: (Math.random() - 0.5) * 0.00001,
  //         y: (Math.random() - 0.5) * 0.00001
  //       });
  //     }
  //   });
  // });

  // // add mouse control
  // let mouse = Mouse.create(render.canvas),
  //   mouseConstraint = MouseConstraint.create(engine, {
  //     mouse: mouse,
  //     constraint: {
  //       stiffness: 0.1,
  //       render: {
  //         visible: false
  //       }
  //     }
  //   });
  //
  // Composite.add(world, mouseConstraint);
  //
  // // keep the mouse in sync with rendering
  // render.mouse = mouse;
  //
  // // Track scroll position for mouse offset
  // let scrollY = window.scrollY;
  //
  // // Update mouse position on scroll
  // window.addEventListener('scroll', function () {
  //   const deltaY = window.scrollY - scrollY;
  //   mouse.position.y += deltaY;
  //   mouse.offset.y += deltaY;
  //   scrollY = window.scrollY;
  // });
  //
  // // Add scroll handling
  // render.canvas.addEventListener('wheel', function (event) {
  //   event.stopPropagation();
  //
  //   window.scrollBy({
  //     top: event.deltaY,
  //     behavior: 'auto'  // Changed to auto for better sync
  //   });
  // }, { passive: false });
  //
  // // Update mouse position when entering canvas
  // render.canvas.addEventListener('mousemove', function (event) {
  //   mouse.position.x = event.offsetX;
  //   mouse.position.y = event.offsetY;
  // });
  //
  // render.canvas.addEventListener('mouseenter', function () {
  //   document.body.style.overflow = 'auto';
  // });

  // fit the render viewport to the scene
  Render.lookAt(render, {
    min: { x: 0, y: 0 },
    max: { x: window.innerWidth, y: renderHeight }
  });

  let lastTime = Common.now();

  // Events.on(engine, 'beforeUpdate', function (event) {
  //   const engine = event.source;
  //   // apply random forces every 5 secs
  //   if (Common.now() - lastTime >= 1000) {
  //     shakeScene(engine);
  //     // update last time
  //     lastTime = Common.now();
  //   }
  // });

  // const shakeScene = function (engine) {
  //   const timeScale = (1000 / 60) / engine.timing.lastDelta;
  //   const bodies = Composite.allBodies(engine.world);
  //
  //   for (var i = 0; i < bodies.length; i++) {
  //     const body = bodies[i];
  //     if (!body.isStatic && body.position.y >= 290) {
  //       const xForceMagnitude = (0.02 * body.mass) * timeScale;
  //       const forceMagnitude = (0.004 * body.mass) * timeScale;
  //       Body.applyForce(body, body.position, {
  //         y: (forceMagnitude + Common.random() * forceMagnitude) * Common.choose([1, -1]),
  //         x: (xForceMagnitude + Common.random() * xForceMagnitude) * Common.choose([1, -1]),
  //       });
  //     }
  //   }
  // };

  Render.run(render);
}

let previousFooterWidth = window.innerWidth;
window.addEventListener('resize', function () {
  // Only re-render if width has changed
  if (previousFooterWidth !== window.innerWidth) {
    previousFooterWidth = window.innerWidth;
    document.getElementById('footer')?.innerHTML = '';
    renderFooter();
  }
});

renderFooter()
