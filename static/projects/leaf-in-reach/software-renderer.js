import {SVGRenderer} from './vendor/SVGRenderer.js';

// Three.js projects and shades the CAD triangles on the CPU. Draw its paths
// directly to Canvas2D, avoiding a large live SVG tree during orbit gestures.
export class SoftwareRenderer {
  constructor() {
    this.domElement=document.createElement('canvas');
    const context=this.domElement.getContext('2d',{alpha:false});
    const projector=new SVGRenderer();
    projector.setQuality('high');projector.setPrecision(2);
    let width=1,height=1;
    projector.domElement.appendChild=node=>{
      const data=node.getAttribute('d');if(!data)return node;
      const path=new Path2D(data),style=node.style;
      if(style.fill && style.fill!=='none'){
        context.globalAlpha=Number(style.fillOpacity||1);context.fillStyle=style.fill;context.fill(path);
      }
      if(style.stroke && style.stroke!=='none'){
        context.globalAlpha=Number(style.strokeOpacity||1);context.strokeStyle=style.stroke;context.lineWidth=Number(style.strokeWidth)||1;context.lineCap=style.strokeLinecap||'round';context.stroke(path);
      }
      return node;
    };
    this.setSize=(w,h)=>{width=w;height=h;this.domElement.width=w;this.domElement.height=h;projector.setSize(w,h);};
    this.render=(scene,camera)=>{
      context.setTransform(1,0,0,1,0,0);context.globalAlpha=1;
      context.fillStyle=scene.background?.getStyle()||'#101b1c';context.fillRect(0,0,width,height);
      context.translate(width/2,height/2);projector.render(scene,camera);
    };
  }
}
