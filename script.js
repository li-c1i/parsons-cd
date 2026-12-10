
const { Engine, Render, Runner, Bodies, Composite, Composites, Common, Mouse, MouseConstraint } = Matter;

const container = document.getElementById('container');
const bowl = document.getElementById('bowl');

const width = window.innerWidth;
const height = window.innerHeight;




const bowlSize = Math.min(width * 0.95, 460);
const bowlX = width / 2;
const bowlY = height - bowlSize * 0.62;

bowl.style.fontSize = bowlSize + 'px';
bowl.style.left = bowlX + 'px';
bowl.style.top = bowlY + 'px';




const engine = Engine.create();
const world = engine.world;

const render = Render.create({
  element: container,
  engine: engine,
  options: {
    width: width,
    height: height,
    wireframes: false,
    background: 'transparent',
    pixelRatio: 'auto'
  }
});

Render.run(render);

const runner = Runner.create();
Runner.run(runner, engine);




const invisible = { visible: false };

Composite.add(world, [
  Bodies.rectangle(width / 2, height + 25, width, 50, { isStatic: true, render: invisible }),
  Bodies.rectangle(-25, 0, 50, height * 4, { isStatic: true, render: invisible }),
  Bodies.rectangle(width + 25, 0, 50, height * 4, { isStatic: true, render: invisible })
]);




const rimY = bowlY - bowlSize * 0.1;
const radiusX = bowlSize * 0.4;
const radiusY = bowlSize * 0.36;
const pieces = 24;

for (let i = 0; i < pieces; i++) {
  const a1 = Math.PI * i / pieces;
  const a2 = Math.PI * (i + 1) / pieces;

  const x1 = bowlX + radiusX * Math.cos(a1);
  const y1 = rimY + radiusY * Math.sin(a1);
  const x2 = bowlX + radiusX * Math.cos(a2);
  const y2 = rimY + radiusY * Math.sin(a2);

  const piece = Bodies.rectangle(
    (x1 + x2) / 2,
    (y1 + y2) / 2,
    Math.hypot(x2 - x1, y2 - y1) + 2,
    14,
    {
      isStatic: true,
      angle: Math.atan2(y2 - y1, x2 - x1),
      friction: 0.3,
      render: invisible
    }
  );

  Composite.add(world, piece);
}


Composite.add(world, [
  Bodies.rectangle(bowlX - radiusX - 4, rimY - 8, 8, 24, { isStatic: true, render: invisible }),
  Bodies.rectangle(bowlX + radiusX + 4, rimY - 8, 8, 24, { isStatic: true, render: invisible })
]);



const cereal = Composites.stack(
  bowlX - bowlSize * 0.23,   
  rimY - bowlSize * 1.1,    
  6, 5,                     
  6, 6,                      
  function (x, y) {
    return Bodies.circle(x, y, Common.random(bowlSize * 0.03, bowlSize * 0.05), {
      restitution: 0.6,
      friction: 0.1,
      render: {
        fillStyle: 'transparent',
        strokeStyle: '#c5ab9c',
        lineWidth: 2
      }
    });
  }
);

Composite.add(world, cereal);



const mouse = Mouse.create(render.canvas);

const mouseConstraint = MouseConstraint.create(engine, {
  mouse: mouse,
  constraint: {
    stiffness: 0.2,
    render: { visible: false }
  }
});

Composite.add(world, mouseConstraint);


render.mouse = mouse;

let resizeTimer;

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    location.reload();
  }, 200);
});


mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
