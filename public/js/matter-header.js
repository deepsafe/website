function renderHeader() {
  let Engine = Matter.Engine,
    Common = Matter.Common,
    Body = Matter.Body,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Composite = Matter.Composite,
    Events = Matter.Events,
    Bodies = Matter.Bodies;

  // create engine
  let engine = Engine.create({
    positionIterations: 4,
    velocityIterations: 3,
  }),
    world = engine.world;

  const containerWidth = window.innerWidth < 768 ? window.innerWidth : window.innerWidth < 976 ? 728 : window.innerWidth < 1200 ? 984 : 1240
  const renderHeight = window.innerWidth < 768 ? 400 : 600
  const satoshiSize = {
    width: Math.min(containerWidth / 2, 650),
    height: Math.min(containerWidth / 2, 650) * 366 / 650
  }
  const circleSize = window.innerWidth < 768 ? 50 : 90
  console.log({
    containerWidth,
    satoshiSize,
    renderHeight,
    circleSize
  })


  // create renderer
  let render = Render.create({
    element: document.getElementById('header'),
    engine: engine,
    options: {
      width: window.innerWidth,
      height: renderHeight,
      showAngleIndicator: false,
      wireframes: false,
      background: 'transparent',
      claarCanvas: true,
      optimizeClipping: true,
    }
  });

  Render.run(render);

  // create runner
  let runner = Runner.create();
  Runner.run(runner, engine);

  // add bodies
  Composite.add(world, [
    Bodies.rectangle(window.innerWidth / 2, renderHeight + 18, window.innerWidth, 40, { isStatic: true, friction: 0.001, render: { fillStyle: '#fff' } }),
    Bodies.rectangle(window.innerWidth / 2 + containerWidth / 2 + 5, renderHeight / 2, 10, renderHeight + 20, { isStatic: true, friction: 0, render: { fillStyle: '#fff' } }),
    Bodies.rectangle(window.innerWidth / 2 - containerWidth / 2 - 5, renderHeight / 2, 10, renderHeight + 20, { isStatic: true, friction: 0, render: { fillStyle: '#fff' } }),
    Bodies.rectangle(window.innerWidth / 2, renderHeight - satoshiSize.height / 2, satoshiSize.width - satoshiSize.height / 2 + 20, satoshiSize.height, {
      chamfer: { radius: satoshiSize.height / 2 },
      isStatic: true, friction: 0, render: { fillStyle: '#fff' }
    })
  ]);

  const circleOptions = (path) => ({
    restitution: 0.5,
    friction: 0.005,
    density: 0.005,
    frictionAir: 0.0005,
    slop: 0.5,
    render: {
      strokeWidth: 0,
      strokeStyle: '#ffffff',
      opacity: 1,
      sprite: {
        texture: path,
        xScale: circleSize * 2 / 191,
        yScale: circleSize * 2 / 191
      }
    },
  })

  const btc = Bodies.circle(window.innerWidth / 2 - containerWidth / 3, -20, circleSize, circleOptions('/images/btc.svg'));
  const atom = Bodies.circle(window.innerWidth / 2 + containerWidth / 4, -100, circleSize, circleOptions('/images/atom.svg'));
  const earth = Bodies.circle(window.innerWidth / 2 - containerWidth / 4, -50, circleSize, circleOptions('/images/earth.svg'));
  const human = Bodies.circle(window.innerWidth / 2 - containerWidth / 3, -50, circleSize, circleOptions('/images/human.svg'));
  const wallet = Bodies.circle(window.innerWidth / 2 + containerWidth / 4, -50, circleSize, circleOptions('/images/wallet.svg'));
  const swap = Bodies.circle(window.innerWidth / 2 - containerWidth / 3, -30, circleSize, circleOptions('/images/swap.svg'));
  const sparkle = Bodies.circle(window.innerWidth / 2 + containerWidth / 4, -50, circleSize, circleOptions('/images/sparkle.svg'));
  const network = Bodies.circle(window.innerWidth / 2 - containerWidth / 4, -70, circleSize, circleOptions('/images/network.svg'));
  const doge = Bodies.circle(window.innerWidth / 2 + containerWidth / 6, -80, circleSize, circleOptions('/images/doge.png'));

  const satoshi = Bodies.rectangle(window.innerWidth / 2, renderHeight - satoshiSize.height / 2, satoshiSize.width, satoshiSize.height, {
    isStatic: true,
    chamfer: { radius: satoshiSize.height / 2 },
    collisionFilter: {
      category: 0x0002,
      mask: 0x0000  // This makes it not collide with anything
    },
    render: {
      sprite: {
        texture: 'images/sp.svg',
        xScale: satoshiSize.width / 650,
        yScale: satoshiSize.height / 366
      }
    }
  });

  Composite.add(world, [
    network, btc, human, sparkle, wallet, swap, earth, satoshi, atom, network, doge
  ]);

  // add mouse control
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

  // Composite.add(world, mouseConstraint);

  // keep the mouse in sync with rendering
  // render.mouse = mouse;

  // Track scroll position for mouse offset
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

  Render.run(render);
  //
  // let lastTime = Common.now();
  //
  // Events.on(engine, 'beforeUpdate', function (event) {
  //   const engine = event.source;
  //   // apply random forces every 5 secs
  //   if (Common.now() - lastTime >= 5000) {
  //     shakeScene(engine);
  //     // update last time
  //     lastTime = Common.now();
  //   }
  // });
  //
  // const shakeScene = function (engine) {
  //   const timeScale = (1000 / 60) / engine.timing.lastDelta;
  //   const bodies = Composite.allBodies(engine.world);
  //
  //   for (var i = 0; i < bodies.length; i++) {
  //     const body = bodies[i];
  //
  //     if (!body.isStatic && body.position.y >= 500) {
  //       const forceMagnitude = (0.01 * body.mass) * timeScale;
  //       Body.applyForce(body, body.position, {
  //         x: (forceMagnitude + Common.random() * forceMagnitude) * Common.choose([1, -1]),
  //         y: -forceMagnitude + Common.random() * -forceMagnitude
  //       });
  //     }
  //   }
  // };
  console.log('header rendered')
}

let previousWidth = window.innerWidth;
window.addEventListener('resize', function () {
  // Only re-render if width has changed
  if (previousWidth !== window.innerWidth) {
    previousWidth = window.innerWidth;
    document.getElementById('header')?.innerHTML = '';
    renderHeader();
  }
});
renderHeader()
