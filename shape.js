import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, 300 / 300, 0.1, 1000 );

const container1 = document.getElementById('div1');

const renderer = new THREE.WebGLRenderer({alpha:true});
renderer.setSize(300, 300); 
container1.appendChild(renderer.domElement); 

camera.updateProjectionMatrix();


const textureLoader = new THREE.TextureLoader();
const myTexture = textureLoader.load('poly1.jpg'); 

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { map: myTexture } );

const cube = new THREE.Mesh( geometry, material );
cube.position.set(0, 0, 0);
scene.add( cube );

camera.position.z = 2;

renderer.setAnimationLoop( animate );

function animate( time ) {
  cube.rotation.x = time / 4000;
  cube.rotation.y = time / 2000;
  renderer.render( scene, camera );
}



const scene2 = new THREE.Scene();
const camera2 = new THREE.PerspectiveCamera( 75, 200 / 200, 0.1, 1000 );

const container2 = document.getElementById('div2');

const renderer2 = new THREE.WebGLRenderer({alpha:true});
renderer2.setSize( 500, 500 );
container2.appendChild(renderer2.domElement); 

const textureLoader2 = new THREE.TextureLoader();
const myTexture2 = textureLoader2.load('mensh_2.png'); 

const geometry2 = new THREE.BoxGeometry( 1, 1, 1 );
const material2 = new THREE.MeshBasicMaterial( { map: myTexture2 } );

const cube2 = new THREE.Mesh( geometry2, material2 );
cube2.position.set(0, 0, 1);
scene2.add( cube2 );

camera2.position.z = 3;

renderer2.setAnimationLoop( animate2 );

function animate2( time ) {
  cube2.rotation.x = time / 5000;
  cube2.rotation.y = time / 7500;
  renderer2.render( scene2, camera2 );
}




const scene3 = new THREE.Scene();
const camera3 = new THREE.PerspectiveCamera( 75, 200 / 200, 0.1, 1000 );

const container3 = document.getElementById('div3');

const renderer3 = new THREE.WebGLRenderer({alpha:true});
renderer3.setSize( 500, 500 );
container3.appendChild(renderer3.domElement); 

const textureLoader3 = new THREE.TextureLoader();
const myTexture3 = textureLoader3.load('fassiel_2.png'); 

const geometry3 = new THREE.BoxGeometry( 1, 1, 1 );
const material3 = new THREE.MeshBasicMaterial( { map: myTexture3 } );

const cube3 = new THREE.Mesh( geometry3, material3 );
cube3.position.set(0, 0, 1);
scene3.add( cube3 );

camera3.position.z = 3;

renderer3.setAnimationLoop( animate3 );

function animate3( time ) {
  cube3.rotation.x = time / 5000;
  cube3.rotation.y = time / 7500;
  renderer3.render( scene3, camera3 );
}




const scene4 = new THREE.Scene();
const camera4 = new THREE.PerspectiveCamera( 75, 200 / 200, 0.1, 1000 );

const container4 = document.getElementById('div4');

const renderer4 = new THREE.WebGLRenderer({alpha:true});
renderer4.setSize( 300, 300 );
container4.appendChild(renderer4.domElement); 

const textureLoader4 = new THREE.TextureLoader();
const myTexture4 = textureLoader3.load('back.jpg'); 

const geometry4 = new THREE.BoxGeometry( 1, 1, 1 );
const material4 = new THREE.MeshBasicMaterial( { map: myTexture4 } );

const cube4 = new THREE.Mesh( geometry4, material4 );
cube4.position.set(0, 0, 0);
scene4.add( cube4 );

camera4.position.z = 2;

renderer4.setAnimationLoop( animate4 );

function animate4( time ) {
  cube4.rotation.x = time / 4000;
  cube4.rotation.y = time / 2000;
  renderer4.render( scene4, camera4 );
}
